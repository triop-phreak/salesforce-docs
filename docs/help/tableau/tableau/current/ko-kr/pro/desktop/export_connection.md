---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e6817cffea3bee6502e5ded4dde28a6a4795e2a50d473fb8af2c771e7f29baf
title: 데이터 원본 저장
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/export_connection.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/export_connection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f028f28c1c5d09063860cae3d2903e7e9413ce842e16932f53f50d4e94a1ed06
description: Save a data source to a .tds or .tdsx file to reuse or share locally.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본 저장

다른 통합 문서에서 사용하거나 동료와 공유하려는 데이터 연결을 만든 경우 데이터 원본을 파일로 내보내 저장할 수 있습니다. 또한 조인된 테이블, 기본 속성 또는 사용자 지정 필드(예: 그룹, 집합, 계산된 필드 및 구간차원 필드)를 데이터 패널에 추가한 경우 이 작업을 수행할 수 있습니다.

**참고:** 이 항목에서는 Tableau Server 또는 Tableau Cloud에 게시하지 않는 경우 로컬에서 재사용할 데이터 원본을 저장하는 방법에 대해 설명합니다. 서버 기반의 데이터 원본 공유에 대한 자세한 내용은 [데이터 원본 및 통합 문서 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_overview.htm)를 참조하십시오.

## 로컬 데이터 원본 저장을 위한 옵션

다음 두 형식 중 하나로 데이터 원본을 저장할 수 있습니다.

![연결 내보내기 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/export_connection3.png)데이터 원본(.tds) - 다음을 비롯하여, 데이터 원본 연결에 필요한 정보만 포함되어 있습니다.

- 데이터 원본 유형
- 데이터 원본 페이지에 지정된 연결 정보(예: 데이터베이스 서버 주소, 포트, 로컬 파일 위치 및 테이블)
- 그룹, 집합, 계산된 필드, 구간차원
- 기본 필드 속성(예: 숫자 형식, 집계 및 정렬 순서)

데이터 원본을 사용할 모든 사용자가 연결 정보에 정의되어 있는 기초 파일 또는 데이터베이스에 액세스해야 하는 경우 이 형식을 사용합니다. 예를 들어 기초 데이터가 컴퓨터에 있는 CSV 파일이고 혼자만 파일을 사용하거나, 데이터가 클라우드 플랫폼에서 호스팅되고 모든 동료가 사용자와 동일한 액세스 권한을 가집니다.

![연결 내보내기 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/export_connection4.png)패키지 데이터 원본(.tdsx) - 데이터 원본(.tds) 파일의 모든 정보는 물론 모든 로컬 파일 기반 데이터 또는 추출의 복사본도 포함합니다.

패키지 데이터 원본은 압축된 단일 파일입니다. 연결 정보에 정의되어 있는 기초 데이터에 액세스할 수 없는 사람들과 데이터 원본을 공유하려면 이 형식을 사용합니다.

## 데이터 원본 저장

1. Tableau Desktop에서 파일로 저장하려는 데이터에 대한 연결이 있는 통합 문서를 엽니다.
2. 데이터 패널 맨 위에서 데이터 원본 이름을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)한 다음 저장된 데이터 원본에 추가를 선택합니다.
3. 파일 이름을 입력하고, 파일 유형(.tds 또는 .tdsx)을 선택한 다음 저장을 클릭합니다.

## 데이터 원본에 연결

기본적으로 Tableau는 .tds 및 .tdsx 파일을 Tableau 리포지토리의 데이터 원본 폴더에 저장합니다. 기본 위치를 사용할 경우 연결 패널에서 데이터 원본에 연결할 수 있습니다.

![Sales Connection(매출 연결)이라는 레이블 지정된 단추가 하이라이트된 연결 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/export_connection2.png)

다른 위치를 지정한 경우에는 파일 > 열기를 선택하고 원하는 위치로 이동하여 데이터 원본에 연결할 수 있습니다.

## 기초 데이터 위치를 변경한 후 데이터 원본 업데이트

.tds 파일에 참조가 포함된 로컬 데이터 파일을 이동하면 Tableau에서 데이터 원본을 열려고 할 때 원래 데이터 원본을 찾거나 바꾸라는 메시지가 나타납니다. 원래 데이터 원본을 바꾸는 경우 대체 데이터의 형식이 원래 형식(예: Excel 또는 MySQL)과 동일해야 합니다. 구체적인 파일 경로를 저장하지 않으려면 데이터 원본을 .tdsx 파일로 저장하십시오.