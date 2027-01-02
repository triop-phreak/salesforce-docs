---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a28866346de265a2c0e36472692a18d17d247dc11246a5f43ee3dc2ccbd376e4
title: SSL(Secure Sockets Layer)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ssl.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3ef7ff7a4b3b4b21861385545b7bc62de620ae5f82264bf7409135b713b5fbb
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SSL(Secure Sockets Layer)

이 페이지에서는 웹 서버와 클라이언트 사이에 암호화된 링크를 설정하는 보안 기술을 광범위하게 지칭하기 위해 'SSL'이라는 용어를 사용합니다.여기에는 SSL의 후속 버전이자 Tableau Server에서 사용하는 기술인 TLS(Transport Layer Security)도 포함됩니다.SSL을 사용하려면 Tableau Server에 SSL 인증서를 설치해야 합니다.

**중요:** 버전 2025.2(Tableau Desktop), 2025.3(Tableau Server) 및 2025년 6월(Tableau Cloud)부터 Tableau는 OpenSSL 3.4.x 및 수준 2 보안을 사용합니다.수준 2 보안에는 2048비트 이상의 키가 필요합니다.기존의 모든 수준 1 보안 키는 더 이상 작동하지 않으며 새 키 쌍을 생성하고 배포해야 합니다.권장대로 최소 2048비트 길이의 키를 생성한 경우 아무 조치가 필요하지 않습니다.자세한 내용은 [키 생성](https://help.tableau.com/current/server-linux/ko-kr/ssl_cert_create.htm#generate-key)을 참조하십시오.

다음과 같은 방식으로 SSL을 사용하도록 Tableau Server를 구성할 수 있습니다.

- 클라이언트(Tableau Desktop, 웹 브라우저, API 및 tabcmd.exe)에서 Tableau Server로 전송되는 외부 HTTP 트래픽에 SSL을 사용합니다.
- 클라이언트(Tableau Desktop, 웹 브라우저, API 및 tabcmd.exe)와 Tableau Server 간에 상호(양방향) SSL을 사용합니다.상호 SSL을 사용하는 경우 각 클라이언트에도 인증서가 필요합니다.
- 내부 서버 구성 요소와 리포지토리 사이의 HTTP 트래픽에 SSL을 사용합니다.모든 연결에 대해 '필수'로 구성하거나, 사용자 연결에 대해 '선택 사항'으로 구성하거나, 모든 연결에 대해 '해제'로 구성할 수 있습니다(권장하지 않음).
- 내부 서버 구성 요소 및 서비스 간의 통신에 SSL을 사용합니다.이 기능은 버전 2026.3.0에서 추가되었습니다.

**참고:**Tableau Server는 사용자 인증에 SSL을 사용합니다.SSL은 Tableau Server에서 호스팅되는 콘텐츠(데이터 원본 및 통합 문서)에 대한 사용 권한 및 권한 부여를 처리하는 데 사용되지 않습니다.

## 이 섹션의 다른 문서