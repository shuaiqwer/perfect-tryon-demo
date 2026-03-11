const API_BASE_URL = 'http://localhost:8080'

export const apiConfig = {
  baseURL: API_BASE_URL,
  tryOnEndpoint: `${API_BASE_URL}/api/tryon`,
  presetGarments: [
    {
      id: 'linen-dress',
      name: '亚麻连衣裙',
      imageUrl: `${API_BASE_URL}/public/garments/linen-dress.svg`
    },
    {
      id: 'city-jacket',
      name: '都市夹克',
      imageUrl: `${API_BASE_URL}/public/garments/city-jacket.svg`
    },
    {
      id: 'sport-set',
      name: '运动套装',
      imageUrl: `${API_BASE_URL}/public/garments/sport-set.svg`
    },
    {
      id: 'classic-shirt',
      name: '经典衬衫',
      imageUrl: `${API_BASE_URL}/public/garments/classic-shirt.svg`
    }
  ]
}

export default apiConfig