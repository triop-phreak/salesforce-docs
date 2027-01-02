---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ce74b294b8c32f146b53da231fadf1326dd9303fcd45d23f171201fd5bb3ad8
title: 비공개 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/ko-kr/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a9d23349ff45fa1234fd73b6ff0d2953627acb4b00493638369c4cb70e7f3ac
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 비공개 연결

비공개 연결은 AWS PrivateLink를 사용하여 네트워크 환경과 Tableau Cloud 간에 안전한 전용 비공개 연결을 제공합니다. 트래픽을 전적으로 비공개 주소 공간을 통해 라우팅함으로써, 데이터가 공용 인터넷을 절대 통과하지 않습니다. 이러한 네트워크 격리는 GDPR, HIPAA 및 CCPA와 같은 엄격한 보안 정책 및 규정 준수 규정을 충족하는 데 도움이 됩니다.

## 아웃바운드 비공개 연결

아웃바운드 비공개 연결을 사용하면 사용자가 Tableau Cloud에서 클라우드 호스팅 데이터 공급자에 안전하게 연결할 수 있습니다. 데이터 트래픽을 사설망으로 제한하고 Tableau Bridge와 같은 다른 도구의 필요성을 없애면 아키텍처를 간소화할 수 있습니다. 연결이 설정되면 작성자가 표준 데이터베이스 연결과 마찬가지로 특수 연결 주소를 사용하면 됩니다.

자세한 내용은 [아웃바운드 비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_setup_overview.htm)을 참조하십시오.

## 인바운드 비공개 연결

인바운드 비공개 연결은 조직의 네트워크에서 Tableau Cloud로 이동하는 트래픽을 보호합니다. 이는 웹 브라우저 액세스, Tableau Desktop 게시, Tableau Bridge 연결 및 API 호출을 포함하여 비공개 연결을 통한 표준 상호 작용을 지원합니다. 이를 통해 분석 데이터, 사용자 세션 및 로그인 페이지가 공용 웹에서 완전히 분리됩니다.

자세한 내용은 [인바운드 비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_inbound.htm)을 참조하십시오.

## 이 섹션의 다른 문서