---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44cbc073e48b3692829ccefefbc1f8a74444ab1b248b529b22f16a9a91d3340b
title: Tableau Server 뷰의 내장된 이미지
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a3fe3729ce75726f4a98f68b4f52284d03d0a2a459da32435cbc4af9fec6e59
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 뷰의 내장된 이미지

`<script>` 또는 `<iframe>` 태그로 뷰를 내장할 수 있으며 뷰를 이미지로 내장할 수도 있습니다. 뷰는 대화형이 아니지만 이미지가 내장되면 페이지 전체가 다시 로드될 때마다 뷰가 업데이트되어 최신 데이터를 표시합니다.

**참고:** 이 접근 방식은 내장된 이미지에 액세스하는 사용자가 Tableau Server에서 활성 웹 브라우저 세션을 가지고 있으며 Active Directory를 사용하여 자동으로 로그인하는 경우에만 적용됩니다.

1. 이미지를 내장할 페이지로 이동합니다.
2. 페이지를 편집하고 `<img>` 태그를 추가합니다. 여기서 원본은 뷰에서 공유를 클릭한 다음 링크 복사를 클릭하여 얻는 URL입니다. 예를 들면 다음과 같습니다.
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">