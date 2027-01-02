---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46e7363d411b0c91d63b84a9e66e0adf4a1b55dc102322b3fbd5ff250d079008
title: Bridge를 통한 데이터 새로 고침 중지
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a9897ca172ad2493bfffad0022820ab53bc6305bd8e0bff3d1c00fb3b212b1a
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Bridge를 통한 데이터 새로 고침 중지

Bridge 일정을 실행할 때 Tableau Bridge를 통한 데이터 새로 고침을 중지할 수 있습니다.

Bridge 사용을 중지하는 경우 Bridge에 의존하는 데이터 원본에 종속된 뷰가 더 이상 데이터를 표시하지 않고 빈 페이지를 생성합니다.

Bridge 레거시 일정은 가상 연결에 대한 새로 고침을 지원하지 않습니다.

## Tableau Cloud를 사용하도록 새로 고침의 연결 유형 변경

게시된 데이터 원본에 여러 데이터 연결이 있는 경우 Tableau Cloud는 기본적으로 Bridge를 사용합니다. 퍼블릭 클라우드 연결과 온프레미스 연결이 1개 이상 있는 데이터 원본의 경우 여러 데이터 연결 유형이 있는 것입니다. Tableau Cloud를 사용하도록 Bridge 대신 Bridge 새로 고침 일정에 대한 추출 새로 고침의 연결 유형을 편집할 수 있습니다.

연결 유형을 변경하려면:

1. 데이터 원본의 연결 탭에서 연결 편집을 클릭합니다.
    
    ![데이터 연결 목록에 세계 지표라는 데이터 원본이 나타납니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_network_edit.png)
2. 네트워크 연결 유형에 Bridge를 사용하지 않으려면 **Tableau Cloud**를 선택합니다. 연결 유형에 Bridge를 사용하려면 **사설망**을 선택합니다.
    
    **참고**: 데이터 원본과 관련된 모든 데이터 연결을 동일한 연결 유형으로 변경해야 합니다.
    
    ![데이터 연결 편집 대화 상자를 사용하면 데이터 연결을 편집하고 Tableau Cloud 또는 사설망 중에서 선택할 수 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_network_edit_private.png)

## 이 섹션의 다른 문서