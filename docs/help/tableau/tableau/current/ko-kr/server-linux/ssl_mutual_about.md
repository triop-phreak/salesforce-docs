---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54aed74fd1b39fd7956bf9e6413e4d32b35a7c3c43e19a344e1f95caa4a59112
title: 상호 SSL 인증의 작동 방식
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ssl_mutual_about.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ssl_mutual_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d14a21d070ccf9d060528fa617f54a8365f2f518bae8bd6f2fc3da648038145
description: Understand how mutual SSL authentication works with Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 상호 SSL 인증의 작동 방식

상호(양방향) SSL 인증은 암호화된 데이터 스트림, 서버와 클라이언트 양측의 상호 인증 및 직접 액세스의 편의성을 모두 제공합니다. Tableau Server에서 상호 SSL을 사용하려면 다음이 필요합니다.

- Tableau Server에 구성된 외부 SSL
- Tableau Server에 대해 신뢰할 수 있는 CA가 발행한 SSL 인증서 이 파일은 CA 인증서 파일을 연결한 것입니다. "CA"는 Tableau Server에 연결할 클라이언트 컴퓨터에 인증서를 발급하는 _인증 기관_입니다. CA 인증서 파일 업로드 작업에서 신뢰가 설정되고 Tableau Server는 이 신뢰를 통해 클라이언트 컴퓨터가 제시하는 개별 인증서를 인증할 수 있습니다.
- Tableau Server에 연결할 각 클라이언트의 인증서
- 상호 SSL을 사용하도록 구성된 Tableau Server

Tableau Server와 클라이언트는 서로 유효한 인증서가 있는지 확인하며, Tableau Server는 클라이언트 인증서의 사용자 이름을 기반으로 사용자를 인증합니다.

다음 그림에서는 상호 SSL에서 발생하는 이벤트의 순서를 자세히 보여 줍니다.

![Tableau Server 사용자와 Tableau Server 간의 통신 프로세스를 보여주는 다이어그램입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ssl_mutual02.png)

1. 사용자가 Tableau Server로 이동합니다.
2. Tableau Server가 클라이언트 컴퓨터로 서버 SSL 인증서를 보냅니다.
3. 클라이언트 컴퓨터가 Tableau Server 인증서를 확인합니다.
4. 클라이언트 컴퓨터가 Tableau Server로 클라이언트 인증서를 보냅니다.
5. Tableau Server가 클라이언트 인증서를 확인합니다.
6. Tableau Server가 클라이언트 인증서의 사용자 이름을 참조하여 사용자를 인증합니다.