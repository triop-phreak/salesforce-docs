---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78c6edbf1972ee35b2dc8bb6e7023cc4e68e14a49eff279e0f0070ad296cacc2
title: Tableau 支援用於構建地圖檢視的位置資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/maps_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96b327d49f60a252cc55312ba4e3312b109849fcd5b122fac7f055dfa3cddf3d
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Tableau 支援用於構建地圖檢視的位置資料

Tableau 支援全球機場代碼、城市、國家、地區、領地、州、省和一些郵遞區號和二級行政區（縣同層級地區）。Tableau 也支援美國地區代碼、核心基礎統計區域 (CBSA)、都市統計區域 (MSA)、國會選區和郵遞區號。此外還支援任何緯度和經度座標，只要它們是十進位度數。

**附註：**有關 Tableau 支援的資料位置（按國家/地區）的完整清單，請參閱 Tableau 網站上的[關於 Tableau 地圖](https://www.tableau.com/zh-tw/mapdata)。

  

## 在 Tableau 不能識別您的位置資料的情況下該怎麼辦

- **如果 Tableau 可識別您的位置資料，並為您的欄位自動指派地理角色**（您將知道此情況發生，因為 \[**資料**\] 窗格中這些欄位的旁邊將有一個地球圖示 ![地球圖示，表示地理角色已套用於欄位。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/geoicon.png)），然後您即可構建地圖檢視。只需按兩下其中的一個地理區域就可得到地圖。
- **如果 Tableau 未立即識別您的位置資料**，並且您無法構建地圖檢視，您將需要為欄位指派地理角色。請參閱[為欄位指派地理角色](https://help.tableau.com/current/pro/desktop/zh-tw/maps_geographicroles.htm#AssignRole)部分瞭解操作方法。
    
    **附註：**只有當 Tableau 支援您的位置資料時，此過程才適用。如果 Tableau 不支援您的資料，在 Tableau 中對應該資料的同時，您還可以執行一些操作：
    
    - [編輯資料來源中的位置名稱以與 Tableau 位置名稱相符](https://help.tableau.com/current/pro/desktop/zh-tw/maps_editlocation.htm)
    - [自訂您的資料地理編碼](https://help.tableau.com/current/pro/desktop/zh-tw/custom_geocoding.htm)
    - [混合地理資料](https://help.tableau.com/current/pro/desktop/zh-tw/maps_customgeocode_ex_datablend.htm)
    - [使用空間資料來構建地圖檢視](https://help.tableau.com/current/pro/desktop/zh-tw/maps_shapefiles.htm)
    
    **附註：**在 Tableau Desktop 版本 10.2 和更高版本上才支援連線到空間資料。

## 另請參閱

[關於 Tableau 地圖資料](https://www.tableau.com/zh-tw/mapdata)

[關於 Tableau 地圖合作夥伴](https://www.tableau.com/zh-tw/mapdata#vendors)

## 此區段的其他文章