---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 040ae17942b90bc5e423523ed493ea3544b695abd2f07aeb9c24ef72150f8d1a
title: Wiki에 뷰 내장
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ko-kr/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e57616c65e427c4d01c266e6cf15ed8c9790d3ba31d202f6e68cdf179ce624ba
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Wiki에 뷰 내장

뷰를 `<iframe>` 태그 안에 넣으면 간단하게 뷰를 Wiki 또는 다른 웹 페이지에 내장할 수 있습니다.

1. 뷰를 내장할 Wiki 페이지로 이동합니다.
2. 페이지를 편집하고 `<iframe>`을 추가합니다. 여기서 원본은 뷰에서 공유를 클릭한 다음 링크 복사를 클릭하여 얻는 URL입니다. 예를 들면 다음과 같습니다.
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. 변경 내용을 저장합니다.
    
    Tableau Server를 사용하며 서버와 Wiki가 모두 Active Directory를 사용하여 사용자를 자동으로 인증하도록 구성되어 있는 경우 사용자가 뷰를 즉시 볼 수 있습니다. 그렇지 않은 경우에는 뷰를 보려면 먼저 로그인하라는 메시지가 표시됩니다.
    
    ![사용자 이름과 비밀번호 필드가 있는 Tableau 로그인 페이지입니다.](/tableau/next/ko-kr/pro/desktop/ko-kr/Img/embedded14.png)