---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07dc0f2c25d3c55949744b358a7f1b0128746727b061660cd5c883961636b459
title: 다중 내장된 뷰의 로드 순서 제어
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/embed_loadorder.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/embed_loadorder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 370c394231ef62faba42bc85f693e2a0f8134ed7e9c54d8ecaa7c2245163ef94
description: Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 다중 내장된 뷰의 로드 순서 제어

> [!TIP]
> 
> Tableau Server 2022.3 이상 및 Tableau Cloud의 내장 코드가 Embedding API v3을 사용하도록 변경되었습니다. 내장에 대한 최신 정보는 [Embedding API 도움말](https://help.tableau.com/current/api/embedding_api/en-us/index.html)을 참조하십시오. 본 항목의 정보는 이전 버전의 Embedding(Tableau JavaScript API v1 및 v2 사용)에 대한 것입니다.

이전 버전의 Embedding을 사용하여 로드 순서 제어

뷰 사용자에 대해 다중 뷰가 로드되는 순서를 제어할 수 있습니다. 이 기능은 Tableau JavaScript 파일 기반 내장 코드를 사용해서만 액세스할 수 있습니다.

다음 예제에서는 두 개의 뷰가 내장됩니다. 두 번째 뷰가 먼저 로드되고 다음으로 상위 뷰가 로드됩니다. 다중 뷰를 내장하고 해당 뷰에 동일한 로드 순서 값을 모두 제공하는 경우 또는 로드 순서 매개 변수를 지정하지 않는 경우 로드 순서 매개 변수가 페이지에 나타나는 순서대로 로드됩니다.

**Script 태그 예제**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='600' height='400' style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='MyCoSales/TopPerformers' /> 
   <param name='tabs' value='yes' /> 
   <param name='toolbar' value='yes' /> 
   <param name='filter' value='Salesperson=Top 5' /> 
   <param name='load-order' value='0' /> 
</object> 
<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='600' height='400' style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='MyCoSales/SalesScoreCard' /> 
   <param name='tabs' value='yes' /> 
   <param name='toolbar' value='yes' />  
   <param name='load-order' value='-1' /> 
</object>