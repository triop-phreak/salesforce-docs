---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bc31b5757be1a091c89903dd46395acdc5ca725d0427d73ac5485c9662f72f3
title: Tableau Bridge에서 아웃바운드 비공개 연결로 마이그레이션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/current/online/ko-kr/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92b8ede0124ce484c53dc8baa373f7c91d361f641294388f2e33a14c5a79289c
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Bridge에서 아웃바운드 비공개 연결로 마이그레이션

Tableau Bridge, Data Connect 및 Private Connect는 모두 Tableau Cloud 및 비공개 데이터로 작업할 때 일반적으로 요구되는 보안 및 네트워크 요구 사항을 충족합니다. 경우에 따라 비공개 연결은 Tableau Bridge 또는 Data Connect보다 간단하고 유지 관리가 적은 솔루션을 제공하므로, 통합 문서 또는 데이터 원본이 Tableau Bridge 또는 Data Connect 대신 비공개 연결을 사용하도록 업데이트하고 싶을 수 있습니다. 연결 서버 이름(필요한 경우 포트 포함)을 변경하여 통합 문서 또는 데이터 원본이 비공개 연결을 사용하도록 업데이트할 수 있습니다.

## 비공개 연결을 사용하도록 데이터 원본 또는 통합 문서 업데이트

### 필수 요건

다음 정보를 확보해야 합니다.

- 비공개 연결의 연결 주소. 사이트 관리자와 Cloud 관리자가 연결 주소에 액세스할 수 있습니다.
- 데이터베이스의 포트 번호(현재 번호와 다른 경우). 포트 번호는 AWS의 끝점 서비스 구성에 따라 다르며, 다른 포트 번호가 필요한 경우 이를 구성한 사람(또는 구성한 당사자와 상호 작용한 사람)이 알고 있어야 합니다. 사이트 관리자와 Cloud 관리자도 알고 있어야 합니다.

### 연결 정보 업데이트

1. 왼쪽 탐색 영역에서 탐색을 선택합니다.
2. 게시된 데이터 원본 또는 통합 문서로 이동합니다.
3. 데이터 원본인 경우 연결 탭으로 이동합니다. 통합 문서인 경우 데이터 원본 탭으로 이동합니다.
4. 연결 또는 데이터 원본에 대한 동작 메뉴(...)를 선택한 다음 연결 편집을 선택합니다.
5. 서버 이름을 비공개 연결의 연결 주소로 변경합니다.
6. 서버 포트를 새 포트로 변경합니다(변경이 필요한 경우).
7. 네트워크 유형을 Tableau Cloud로 변경합니다.
8. 저장을 선택합니다.

### 추출 새로 고침이 예약된 자산에 대한 고려 사항

- 네트워크 유형을 사설망에서 Tableau Cloud로 변경해도 기존 추출 새로 고침 일정에서 사용하는 네트워크 유형은 변경되지 않습니다. 기존 추출 새로 고침 일정이 연관된 자산의 네트워크 유형을 변경하는 경우 새 추출 새로 고침 일정을 만들어야 합니다.
- 비공개 연결을 통한 추출 새로 고침은 [동시 새로 고침](https://help.tableau.com/current/online/ko-kr/to_site_capacity.htm#site-extract-refresh-capacity)에 포함되지만 Tableau Bridge를 사용하는 일부 추출 새로 고침은 포함되지 않습니다.