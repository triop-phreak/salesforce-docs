---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2a64b175966f2002b2b6a5e20d703982be6eeafc363987f43b709e5d48044ad
title: Tableau Cloud에서 연결 편집
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_connections_modify.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ccdf71d6a64e3503fa7f2e6d9fe2b78fc4505e6d9829e532f5179c08d36588a
description: Edit published data source connection information on Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud에서 연결 편집

관리자 및 데이터 원본 소유자는 게시된 데이터 원본의 연결 정보를 관리할 수 있습니다. 연결 정보는 데이터 원본, 소유자 및 데이터 액세스 방법을 설명합니다. 데이터베이스 자격 증명을 연결에 내장하여 사용자의 직접 데이터 액세스를 허용하거나 예약된 추출 새로 고침을 사용할 수 있습니다. 또는 사용자 로그인 메시지가 표시되도록 연결을 설정할 수 있습니다. 클라우드 기반 데이터의 서버 이름을 변경할 수도 있습니다

데이터 원본 소유자 또는 사이트 관리자는 사이트에서 직접 이 정보를 관리할 수 있습니다. 예를 들어 데이터 원본을 다시 게시할 필요 없이 태그를 업데이트하거나 데이터 원본 소유자를 변경할 수 있습니다.

1. 수정하려는 데이터 원본이 있는 사이트에서 탐색 페이지를 연 다음 모든 데이터 원본을 표시하도록 필터링합니다.
    
    ![데이터 원본으로 필터링된 탐색](/tableau/current/ko-kr/online/ko-kr/Img/connections1.png)
    
    많은 수의 데이터 원본이 있는 경우 필터를 사용하여 목록 범위를 좁힙니다.
    
    ![필터 옵션](/tableau/current/ko-kr/online/ko-kr/Img/connection_filter.png)
2. 업데이트하려는 데이터 원본 옆에 있는 확인란을 선택하고 동작 메뉴에서 연결 편집을 선택합니다.
    
    **참고:** Bridge 대신 Tableau Cloud를 사용하도록 온라인 예약에 대한 추출 새로 고침의 연결 유형을 편집하려면 [Tableau Cloud를 사용하도록 새로 고침의 연결 유형 변경](https://help.tableau.com/current/online/ko-kr/to_sync_signout_unlink.htm#use_cloud)을 참조하십시오.
3. 연결 정보를 업데이트하고 저장을 클릭합니다.
    
    저장된 자격 증명을 사용하여 데이터를 새로 고칠 수 있는 연결의 경우 [저장된 자격 증명을 사용하여 데이터 새로 고침](https://help.tableau.com/current/online/ko-kr/to_fresh_data_saved_credentials.htm)을 참조하십시오.
    
    **참고**: 연결 테스트 단추는 Bridge 연결을 지원하지 않습니다. 이 단추로 연결을 테스트하는 대신 수동 새로 고침을 실행하여 연결을 테스트하는 것이 좋습니다. 수동 새로 고침 실행에 대한 자세한 내용은 [수동으로 새로 고침 작업 시작](https://help.tableau.com/current/online/ko-kr/to_refresh_extract_manual.htm)을 참조하십시오.
4. 데이터 연결 페이지를 새로 고쳐(F5 또는 Ctrl+R 누르기) 변경 사항을 적용합니다.