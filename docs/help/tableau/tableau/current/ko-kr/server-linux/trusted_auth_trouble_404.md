---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5a211bdaf6ad300ba5ed533f3399e68a0ed7c6c0cdab7a577a3168cf9b4f925
title: HTTP 404 - 파일을 찾을 수 없음
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 207f73da2de6ff6665e281950486e9dc73f07695c7afd3711dda30269b53e0ae
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# HTTP 404 - 파일을 찾을 수 없음

프로그램 코드에서 존재하지 않는 Tableau Server URL을 참조하는 경우 이 오류가 발생할 수 있습니다. 예를 들어 웹 페이지에서 찾을 수 없는 잘못된 URL을 검색하려고 할 때 웹 서버에서 이러한 URL을 생성한 것일 수 있습니다.

이 오류의 또 다른 원인은 [Tableau Server에 신뢰할 수 있는 IP 주소 또는 호스트 이름 추가](https://help.tableau.com/current/server-linux/ko-kr/trusted_auth_trustIP.htm)에 지정된 대로 신뢰할 수 있는 웹 서버를 입력하지 않은 경우입니다. 이미 신뢰할 수 있는 웹 서버를 입력한 경우 IP 주소 또는 호스트 이름이 올바른지 확인하십시오.