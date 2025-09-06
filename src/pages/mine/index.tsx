import { View, Text } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'

export default function Mine() {
  useLoad(() => {
    console.log('Page loaded.')
  })

  return (
    <View className="flex h-screen items-center justify-center bg-pink-100">
      <Text className="text-xl font-bold text-pink-600">这是我的页面</Text>
    </View>
  )
}
