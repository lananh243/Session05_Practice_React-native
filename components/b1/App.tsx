import React from 'react'
import BusinessCard from './BusinessCard'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {
  return (
    <>
        <SafeAreaView>
            <BusinessCard 
                avatar='https://i.pravatar.cc/150'
                name='Nguyễn Văn An'
                title='Lập trình viên React Native'
                contact='0123 456 789'
            />

            <BusinessCard
                avatar='https://24hstore.vn/upload_images/images/loopy-meme/hinh-anh-loopy-meme-bieu-cam-vui.jpg'
                name='Lê Văn Cường'
                title='Lập trình C'
                contact='0248 384 723'
            />

            <BusinessCard
                avatar='https://i.pinimg.com/564x/03/ce/37/03ce37e71f2b569baf0b021498d35839.jpg'
                name='Vũ Thị Trang'
                title='Lập trình Java'
                contact='9283 372 919'
            />
        </SafeAreaView>
    </>
  )
}
