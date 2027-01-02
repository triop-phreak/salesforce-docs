---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4082543b05e1a06ee8e48ce4cbbd5e8d9004dd4ced1a3904614a374ce052f2bf
title: Firebird 3
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b5f211613e3d064acb248080c4f4f5b8540364d364751ed68d6b9fa94edf4db
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Firebird 3

이 문서에서는 Tableau를 Firebird 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

**참고:** 버전 2020.1에서 Firebird 3 커넥터가 Firebird 커넥터를 대체합니다. 이전 버전의 Tableau를 사용하는 경우 [Tableau 도움말](https://www.tableau.com/ko-kr/support/help) 페이지로 이동하고 왼쪽에 있는 드롭다운 목록에서 필요한 버전을 선택합니다. "Firebird"를 검색하여 해당 커넥터에 대한 정보를 찾습니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터베이스를 호스팅하는 서버의 이름
- 데이터베이스 위치
- 사용자 이름 및 비밀번호

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Firebird 3을 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 데이터베이스를 호스팅하는 서버의 이름을 입력합니다.
    2. 데이터베이스 위치를 입력하거나 찾아 선택합니다.
    3. 사용자 이름 및 비밀번호를 입력한 다음 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 테이블을 선택하여 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.

2019.2부터 Firebird 커넥터는 더 이상 사용자 지정 SQL 연결을 지원하지 않습니다.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

## Firebird 추출 업그레이드

버전 10.5부터 Tableau 추출 형식이 .hyper 형식으로 변경되었습니다. 이 형식 변경으로 인해 Firebird 추출을 이전 버전의 Tableau에서 열고 저장한 후 현재 버전의 Tableau에서 사용하거나 .hyper 형식으로 업그레이드해야 합니다. 이전 버전의 Tableau에서 Firebird 추출을 열고 저장하면 Firebird 추출이 .tde 형식으로 업그레이드됩니다. Firebird 추출을 업그레이드하려면 아래에 나열된 단계를 수행하십시오.

1. 이전 버전의 Tableau Desktop을 가져옵니다. 이전 버전의 Tableau Desktop을 가져오려면 Tableau의 [대체 다운로드 사이트](https://www.tableau.com/ko-kr/support/esdalt) 페이지를 참조하십시오.
2. 이전 버전의 Tableau Desktop을 설치한 다음 해당 버전의 Tableau Desktop에서 Firebird 추출을 엽니다.
3. 추출을 저장합니다.
4. 현재 버전의 Tableau Desktop을 사용하여 업그레이드된 Firebird 추출을 엽니다. 추출이 예상한 대로 작동합니다.

**참고:** 버전 10.5부터 Tableau는 .hyper 형식을 사용합니다. 데이터 > 추출 > 업그레이드를 선택하여 .tde에서 .hyper 형식으로 추출을 업그레이드할 수 있습니다. 자세한 내용은 [.hyper 형식으로 추출 업그레이드](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_upgrade.htm)를 참조하십시오. Tableau 버전 2024.3 이상에서는 더 이상 .tde 파일을 사용하거나 업그레이드할 수 없습니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.