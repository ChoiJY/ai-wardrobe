import React from 'react';
import { Pressable, Text, View, ViewStyle } from 'react-native';
import { colors } from './tokens';
export function Page({ children, style }: React.PropsWithChildren<{ style?: ViewStyle }>) { return <View style={[{ flex:1, backgroundColor:colors.paper, paddingHorizontal:24 }, style]}>{children}</View>; }
export function Eyebrow({ children }: React.PropsWithChildren) { return <Text style={{ color:colors.muted, fontSize:10, letterSpacing:1.6, textTransform:'uppercase', marginBottom:8 }}>{children}</Text>; }
export function Title({ children }: React.PropsWithChildren) { return <Text style={{ color:colors.ink, fontSize:30, lineHeight:36, fontWeight:'500', letterSpacing:-0.7 }}>{children}</Text>; }
export function Rule() { return <View style={{ height:1, backgroundColor:colors.line }} />; }
export function Action({ label, onPress, secondary=false }: { label:string; onPress:()=>void; secondary?:boolean }) { return <Pressable accessibilityRole="button" onPress={onPress} style={{ minHeight:50, justifyContent:'center', alignItems:'center', paddingHorizontal:20, backgroundColor:secondary?'transparent':colors.ink, borderWidth:secondary?1:0, borderColor:colors.ink }}><Text style={{ color:secondary?colors.ink:colors.white, fontSize:13, letterSpacing:0.3 }}>{label}</Text></Pressable>; }
export function GarmentArtwork({ category, color=colors.pale }: { category:string; color?:string }) { const glyph = category === '신발' ? '⌁' : category === '하의' ? '〰' : '◒'; return <View style={{ flex:1, minHeight:142, backgroundColor:color, justifyContent:'center', alignItems:'center' }}><Text style={{ color:colors.ink, fontSize:46, fontWeight:'200' }}>{glyph}</Text></View>; }
