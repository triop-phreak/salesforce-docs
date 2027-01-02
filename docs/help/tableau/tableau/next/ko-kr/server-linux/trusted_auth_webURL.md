---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e73a713dfe747ada7e4990370fd5cde9acd9503dc3612abb11ef7b097dfd54a
title: 티켓을 사용하여 뷰 표시
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/trusted_auth_webURL.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/trusted_auth_webURL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb53c0f3bf9f1829cb694ba3999c08c42b437d1b3bdba7fa878b141b7be95fba
description: Display an embedded view using a trusted ticket.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 티켓을 사용하여 뷰 표시

[POST 요청을 만든](https://help.tableau.com/v0.0/server-linux/ko-kr/trusted_auth_webrequ.htm) 후 Tableau Server의 티켓과 뷰의 위치를 웹 서버에 제공하는 코드를 작성해야 합니다. 코드에서는 이 정보를 사용하여 뷰를 표시합니다. 지정하는 방법은 뷰가 내장되어 있는지 여부와 Tableau Server가 다중 사이트를 실행하고 있는지에 따라 달라집니다.

**참고:** 신뢰할 수 있는 티켓은 뷰에만 사용해야 합니다. 그래야 세션이 만들어진 후 신뢰할 수 있는 티켓으로 인증된 사용자만 기본적으로 뷰에 액세스할 수 있습니다. 서버에서 호스팅되는 통합 문서, 프로젝트 페이지 또는 기타 콘텐츠에 액세스할 수 없습니다. 이 기본값은 tsm `wgserver.unrestricted_ticket` 옵션을 사용하여 변경할 수 있습니다.

## Tableau Server 뷰 예제

다음은 Tableau Server를 통해서만 액세스하는 뷰(뷰가 내장되어 있지 않음)를 지정하는 방법에 대한 예입니다.

http://<server\_name>/trusted/<unique\_ticket>/views/<workbook\_name>/<view\_name> 

Tableau Server가 [다중 사이트](https://help.tableau.com/v0.0/server-linux/ko-kr/sites.htm)를 실행 중이고 뷰가 기본 사이트 외의 사이트에 있는 경우에는 경로에 `t/<site_id>`를 추가해야 합니다. 예를 들면 다음과 같습니다.

http://<server\_name/trusted/<unique\_ticket>/t/Sales/views/<workbook\_name>/<view\_name> 

Tableau Server URL에 표시되는 것과 동일한 대/소문자를 사용하십시오.

## 내장된 뷰 예제

다음은 내장된 뷰를 지정하는 방법에 대한 몇 가지 예입니다. 내장 코드로 수행하는 있는 작업 방식은 가지이므로 두 방법 모두 아래에서 다룹니다. 어떤 방법을 사용하든 신뢰할 수 있는 인증서에 고유한 몇 가지 정보를 제공해야 합니다. 자세한 내용은 [내장 코드 작성](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#embed_code.htm)을 참조하십시오..

**참고:** 아래 예제에서는 내장 코드 매개 변수를 사용합니다.. 자세한 내용은 Tableau 도움말에서 [내장 코드 매개 변수](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#embed_list.htm)를 참조하십시오.

### Script 태그 예제

**ticket 매개 변수**

이 예제에서는 `ticket` 개체 매개 변수를 사용합니다.

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

다음은 위의 예제가 다중 사이트 Tableau Server의 경우 어떻게 표시될지를 보여 줍니다. 여기서는 뷰가 `Sales` 사이트에 게시되었습니다.

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="site\_root" value="/t/Sales" /> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

**path 매개 변수**

`ticket`을 사용하는 대신 `path` 매개 변수를 사용하여 뷰의 전체 경로를 명시적으로 지정할 수 있습니다. `path`를 사용하는 경우 Tableau JavaScript 내장 코드에서는 대개 필수 매개 변수인 `name` 매개 변수도 필요하지 않습니다.

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
    <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/MyCoSales/SalesScoreCard" /> 
</object> 

다음은 동일한 예제를 다중 사이트 서버에 대해 살펴 봅니다. 여기서는 `/t/<site_id>`가 사용됩니다.

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
     <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/t/Sales/views/MyCoSales/SalesScoreCard" /> 
</object> 

### iFrame 태그 예제

<iframe src="http://tabserver/trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/workbookQ4/SalesQ4?:embed=yes" width="800" height="600"></iframe>