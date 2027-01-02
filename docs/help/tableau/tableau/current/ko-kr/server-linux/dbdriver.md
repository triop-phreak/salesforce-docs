---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bb9050e9d5eee6f1bb5bbc35c3ac3f1c91edc3b9362516729701e6980bc2b89
title: 데이터베이스 드라이버
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf39c3758ddeffc03d7877ef3ba8c7c4b6bf2d1c373739f4bca4d0fdcebd8ffb
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터베이스 드라이버

Tableau 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. Tableau Server에서 데이터 원본에 연결하려면 먼저 연결할 데이터 원본의 드라이버를 설치해야 합니다. Linux 기반 Tableau Server의 지원 데이터 원본에 대한 자세한 내용은 [Tableau Server 기술 사양 페이지](https://www.tableau.com/ko-kr/products/techspecs#server)에서 찾을 수 있습니다. 모든 지원되는 커넥터에 대한 드라이버 링크 및 설치 지침은 [드라이버 다운로드 페이지](https://www.tableau.com/ko-kr/support/drivers)에서 찾을 수 있습니다.

**중요:** 기본 제공 [관리 뷰](https://help.tableau.com/current/server-linux/ko-kr/adminview.htm)를 사용하려면 PostgreSQL 드라이버를 설치해야 합니다. 드라이버는 [드라이버 다운로드 페이지](https://www.tableau.com/ko-kr/support/drivers)에서 찾을 수 있습니다.

## 다중 노드 서버에 드라이버 설치

Tableau Server 클러스터의 초기 노드에 데이터 원본의 드라이버를 설치해야 합니다. 여러 노드에 Tableau Server를 설치하는 경우 다음 프로세스 중 하나를 실행하는 모든 노드에 드라이버도 설치해야 합니다.

- 응용 프로그램 서버(Vizportal)
- 백그라운더
- 데이터 서버
- VizQL 서버

## 드라이버를 업데이트하기 전에 서버 중지

드라이버를 업데이트할 때, 새 드라이버 버전을 설치하고 이전 버전을 제거하기 전에 Tableau Server를 중지하는 것이 좋습니다. 모든 드라이버에 이 작업이 필수는 아니지만 서버를 중지하면 모든 연결이 충돌 없이 업데이트된 드라이버를 사용하게 됩니다.