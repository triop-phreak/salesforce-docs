---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4bf4f7be8e1b1b536e1d4c51d0a079c54231eb90278707297739aee8bcac835a
title: SAP SuccessFactors
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ffa1b81c8a5700538373779880565a00f30e409346dbc3767f066428655f589
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SAP SuccessFactors

이 문서에서는 Tableau를 SAP SuccessFactors 응용 프로그램에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음 연결 정보를 수집하십시오.

- 환경 계정 ID
- 인증 정보

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 SuccessFactors를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 응용 프로그램 ID를 입력합니다.
    2. 인증 정보를 입력합니다.
    3. **로그인**을 선택합니다.
    
    **참고:** 연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 여전히 연결할 수 없는 경우 네트워크 관리자나 데이터베이스 관리자에게 문의하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. **데이터베이스** 드롭다운 목록에서 데이터베이스를 선택합니다.
    3. **테이블** 아래에서 원하는 테이블을 선택하거나 검색 필드를 사용하여 테이블 이름을 검색합니다.
    
    ## 참고 항목
    
    - [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
    - [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.