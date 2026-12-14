import { Link } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { products } from '@/src/data/seed';
import { useWardrobe } from '@/src/data/WardrobeContext';
import { GarmentArtwork, Eyebrow, Page, Rule, Title } from '@/src/ui/components';
import { colors } from '@/src/ui/tokens';
const filters = ['전체','아우터','상의','하의','신발'] as const;
export default function WardrobeScreen() { const { items } = useWardrobe(); const [filter,setFilter]=useState<string>('전체'); const shown=useMemo(()=>items.filter(x=>filter==='전체'||x.category===filter),[items,filter]);
return <Page style={{ paddingHorizontal:0 }}><ScrollView contentContainerStyle={{ paddingTop:24,paddingBottom:32 }}><View style={{ paddingHorizontal:24 }}><Eyebrow>MY WARDROBE · {items.length} PIECES</Eyebrow><Title>입는 옷을 알아가는{ '\n' }옷장</Title><Text style={{ color:colors.muted,fontSize:13,marginTop:12,lineHeight:20 }}>내 옷과 착용 경험을 기록해{ '\n' }더 나은 선택의 기준을 만듭니다.</Text></View>
<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal:24, gap:22, paddingVertical:24 }}>{filters.map(x=><Text key={x} onPress={()=>setFilter(x)} style={{ color:filter===x?colors.ink:colors.muted, fontSize:13, borderBottomWidth:filter===x?1:0, borderBottomColor:colors.ink, paddingBottom:6 }}>{x}</Text>)}</ScrollView>
<View style={{ flexDirection:'row',flexWrap:'wrap',paddingHorizontal:18 }}>{shown.map(item=>{const product=products.find(p=>p.id===item.productId)!;return <Link key={item.id} href={{pathname:'/item/[id]',params:{id:item.id}}} asChild><Pressable style={{ width:'50%' }}><View style={{ paddingHorizontal:6, paddingBottom:22 }}><View style={{ height:168 }}><GarmentArtwork category={item.category} color={item.category==='신발'?'#E6E1D8':item.category==='아우터'?'#E4E6DF':'#E9E5DD'} /></View><Text style={{ color:colors.ink,fontSize:13,fontWeight:'500',marginTop:10 }}>{product.brand}</Text><Text style={{ color:colors.muted,fontSize:12,marginTop:3 }}>{product.model}</Text><Text style={{ color:colors.muted,fontSize:10,marginTop:6 }}>{item.size || '사이즈 미기록'} · {item.category}</Text></View></Pressable></Link>})}</View>
<View style={{ paddingHorizontal:24, marginTop:4 }}><Rule/><Text style={{ color:colors.muted,fontSize:11,lineHeight:17,paddingTop:12 }}>이미지와 상품 실측은 아직 등록되지 않았어요.{ '\n' }확인되지 않은 정보는 비워두었습니다.</Text></View></ScrollView></Page>;
}
