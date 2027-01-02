---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f535d2170ab45e74d658a268e59af18760cf85237856f7a9fe2ccded2bc75541
title: 在 Tableau 中构建地图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/maps_build2.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/maps_build2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdd7a1cc70b9e263c27dbfbdf83f69ca1e9197c20c0155eff339b37b7fb2ddec
description: Overview of building different map types in Tableau, from simple to choropleth.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 在 Tableau 中构建地图

  
  

## 您想要构建什么类型的地图？

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_simple.htm"><h3 is="heading-item" :level="3" id="简单地图">简单地图</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/maps_build2.1.1.png" alt="美国的简单地图。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-cn/maps_shapefiles.htm"><h3 is="heading-item" :level="3" id="基于空间文件的地图">基于空间文件的地图</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/spatialdata12.png" alt="突出显示三个国家/地区的非洲地图。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_symbol.htm"><h3 is="heading-item" :level="3" id="比例符号地图">比例符号地图</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/maps_symbol6.png" alt="显示地震震中和板块边界的地图。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_pointdistribution.htm"><h3 is="heading-item" :level="3" id="点分布图">点分布图</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/pointdistribution_maps1.png" alt="数据点聚集在美国东部的地图。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_heatmap.htm"><h3 is="heading-item" :level="3" id="热图（密度图）">热图（密度图）</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/maps_density.png" alt="纽约市的密度图。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_choropleth.htm"><h3 is="heading-item" :level="3" id="填充地图（面量图）">填充地图（面量图）</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/choropleth_maps1.png" alt="美国的分级统计地图。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_flow.htm"><h3 is="heading-item" :level="3" id="流程（路径）图">流程（路径）图</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/flow_maps1.png" alt="东亚和太平洋上用彩色编码线标示飞行路线的地图。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_origin_destination.htm"><h3 is="heading-item" :level="3" id="起点终点地图">起点-终点地图</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/spidermap1.png" alt="一张以蓝线从海岸线上的某一点延伸出来的起点-目的地地图。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-cn/maps_dualaxis.htm"><h3 is="heading-item" :level="3" id="双轴（分层）地图">双轴（分层）地图</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/maps_build2.3.png" alt="美国的双轴（分层）地图。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_filledpiechart.htm"><h3 is="heading-item" :level="3" id="包含饼图的填充地图">包含饼图的填充地图</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/maps_build2.2.png" alt="美国用饼图填充的地图。"></p></a></td></tr></tbody></table>

## 此部分中的其他文章