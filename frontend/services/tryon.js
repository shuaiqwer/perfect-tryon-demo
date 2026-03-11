import axios from 'axios'
import request from '../utils/request'
import { apiConfig } from '../utils/config'

function getFileName(path, fallback) {
  if (!path) {
    return fallback
  }

  const segments = path.split('/')
  return segments[segments.length - 1] || fallback
}

function isRemoteUrl(path) {
  return /^https?:\/\//i.test(path || '')
}

function downloadRemoteImage(url) {
  return new Promise((resolve, reject) => {
    uni.downloadFile({
      url,
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.tempFilePath)
          return
        }

        reject(new Error('下载服装图片失败'))
      },
      fail: () => reject(new Error('下载服装图片失败'))
    })
  })
}

function uploadTryOnWithUni(personPath, garmentPath) {
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: apiConfig.tryOnEndpoint,
      files: [
        {
          name: 'person_image',
          uri: personPath
        },
        {
          name: 'garment_image',
          uri: garmentPath
        }
      ],
      success: (uploadRes) => {
        try {
          const data = JSON.parse(uploadRes.data)

          if (uploadRes.statusCode >= 200 && uploadRes.statusCode < 300 && data.code === 0) {
            resolve(data)
            return
          }

          reject(new Error(data.message || '试穿失败'))
        } catch (error) {
          reject(new Error('后端返回了无法解析的数据'))
        }
      },
      fail: () => reject(new Error('上传文件失败'))
    })
  })
}

// #ifdef H5
async function uploadTryOnWithAxios(personFile, garmentUrl) {
  const formData = new FormData()
  let garmentFile = null

  if (garmentUrl instanceof File) {
    garmentFile = garmentUrl
  } else {
    const garmentResponse = await axios.get(garmentUrl, {
      responseType: 'blob'
    })

    garmentFile = new File([garmentResponse.data], getFileName(garmentUrl, 'garment.png'), {
      type: garmentResponse.data.type || 'image/png'
    })
  }

  formData.append('person_image', personFile, personFile.name || 'person.jpg')
  formData.append('garment_image', garmentFile)

  return request.post('/api/tryon', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}
// #endif

export async function submitTryOn({ personPath, personFile, garmentUrl }) {
  // #ifdef H5
  if (personFile) {
    return uploadTryOnWithAxios(personFile, garmentUrl)
  }
  // #endif

  const garmentPath = isRemoteUrl(garmentUrl) ? await downloadRemoteImage(garmentUrl) : garmentUrl
  return uploadTryOnWithUni(personPath, garmentPath)
}