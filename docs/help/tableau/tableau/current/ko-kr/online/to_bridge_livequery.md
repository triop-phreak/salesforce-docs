---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcb225bb1ee823c65026b5e9e5dc76f7244488c891b6b5d5d4bc9422686a5b9e
title: 라이브 연결을 사용하여 사설망 데이터 원본 게시
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_livequery.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_livequery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ca71369cdd9fdfbd1b43fb5ff66e5fe819b6a3f683db019e39b7b897b508131
description: Publish a private network data source with a live connection using Bridge.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 라이브 연결을 사용하여 사설망 데이터 원본 게시

이 항목에서는 데이터 원본 소유자가 사설망 데이터에 대한 라이브 연결을 사용하는 데이터 원본을 게시할 수 있는 방법을 설명합니다. 사설망(사설 클라우드 포함) 데이터에 연결하는 데이터 원본에는 Tableau Bridge가 필요합니다. 이 항목에 설명된 작업에서는 이미 Bridge가 설치되어 있고 사이트 관리자가 관리하고 있다고 가정합니다.

- Bridge는 통합 문서에 내장된 데이터 원본의 데이터를 최신 상태로 유지할 수 있도록 지원합니다. 내장된 데이터 원본이 있는 통합 문서를 게시하려면 [내장된 데이터 원본 사용](https://help.tableau.com/current/online/ko-kr/to_bridge_eds.htm)을 참조하십시오.
- 라이브 연결을 사용하는 사설 클라우드 기반 데이터 원본을 게시하려면 [사설 클라우드 데이터에 연결](https://help.tableau.com/current/online/ko-kr/to_bridge_vpc.htm)을 참조하십시오.
- 라이브 연결을 사용하는 가상 연결을 게시하려면 [가상 연결 만들기](https://help.tableau.com/current/online/ko-kr/dm_vconn_create_conn.htm##select-table-mode-live-or-extract)를 참조하십시오.

## 데이터 원본 게시

아래 절차에서는 라이브 연결을 사용하는 데이터 원본을 게시하는 방법에 대해 설명합니다. 사설망 데이터에 연결하는 데이터 원본에 대한 라이브 연결을 지원하기 위해 Bridge는 라이브 쿼리라는 기능을 사용합니다. 데이터 원본을 최신 상태로 유지하기 위해 Bridge는 데이터베이스를 직접 쿼리하고 데이터 원본에서 사용할 수 있도록 쿼리 결과를 반환합니다.

1. Tableau Desktop에서 데이터 원본을 만듭니다.
2. 서버 > 데이터 원본 게시를 선택하여 게시 프로세스를 시작합니다. 아직 Tableau Cloud에 로그인하지 않은 경우 메시지가 표시됩니다.
3. Tableau Cloud에 데이터 원본 게시 대화 상자에서 데이터 원본에 대한 다양한 옵션을 구성하고 다음을 수행해야 합니다.
    
    - 인증에서 편집을 클릭하고 표시되는 옵션에 따라 내장된 비밀번호 또는 서버 '서비스 계정' 계정을 선택합니다.
    - 데이터 원본이 연결된 데이터 또는 데이터 원본을 구성한 방법에 따라 대화 상자는 기본적으로 라이브 연결을 게시하거나 라이브 연결 또는 추출을 게시하는 옵션을 제공할 수 있습니다. 옵션이 제공되는 경우 라이브 연결 유지 관리를 선택합니다.
4. 게시 단추를 클릭합니다. 그러면 브라우저 창에 Tableau Cloud가 열립니다.
5. 게시 완료 대화 상자에서 완료 단추를 클릭합니다.