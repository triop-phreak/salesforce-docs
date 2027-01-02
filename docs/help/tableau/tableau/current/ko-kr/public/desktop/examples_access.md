---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 476ee9ecd153ca077c260bb5044afabab818692d08811628c7cf81fd1d584f68
title: Microsoft Access
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/examples_access.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/examples_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6fd21c7355d6da79f64a3ba146df7f67aadea1c20191b3267cc4cfec575a3d11
description: Connect Tableau to a Microsoft Access database file and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Microsoft Access

이 문서에서는 Tableau를 Microsoft Access 파일(\*.mdb, \*.accdb)에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다. Tableau는 OLE 개체와 하이퍼링크를 제외한 모든 Access 데이터 유형을 지원합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- Access 파일 이름
- 파일이 비밀번호로 보호된 경우 데이터베이스 비밀번호가 필요합니다.
- 파일에 작업 그룹 보안이 설정되어 있는 경우 작업 그룹 보안 자격 증명이 필요합니다.
    
    - 작업 그룹 파일 이름
    - 사용자
    - 비밀번호

Windows 컴퓨터에 설치된 Tableau Desktop에서 이 커넥터를 사용하십시오.

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Microsoft Access를 선택하고 연결하려는 Access 파일을 선택한 다음 로그인을 선택합니다.
    
    - 비밀번호로 보호됨 - Access 파일이 비밀번호로 보호된 경우 데이터베이스 비밀번호를 선택한 다음 비밀번호를 입력합니다.
    - 작업 그룹 보안 - Access 파일이 작업 그룹 보안으로 보호된 경우 작업 그룹 보안을 선택하고 해당 텍스트 필드에 작업 그룹 파일 이름, 사용자 및 비밀번호를 입력합니다.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오. 기본 이름은 파일 이름을 기준으로 자동 생성됩니다.
    2. 테이블을 캔버스로 끌어옵니다. 테이블 또는 쿼리를 끌 수 있습니다.
    3. 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/public/desktop/ko-kr/customsql.htm)을 참조하십시오.

**참고:** Access 파일에 254자 너비를 초과하는 열이 포함된 경우 Tableau가 해당 필드를 사용할 수 없습니다. Tableau와 연결하기 전에 테이블에서 열을 제거하거나 254자 이내로 수정합니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/public/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/public/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.