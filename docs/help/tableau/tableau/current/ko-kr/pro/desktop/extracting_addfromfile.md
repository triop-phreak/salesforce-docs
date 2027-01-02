---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 275d474526c9088495684797a7924b369b55427b815bc3f6313235808afc6a14
title: 추출에 데이터 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/extracting_addfromfile.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/extracting_addfromfile.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9aa226fdebe331b41686ff22426e140aabf6de3494dfbdd69cc465d81101db3d
description: Add new data to an existing extract from a file or another data source.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 추출에 데이터 추가

두 가지 방법으로 즉, 파일 또는 데이터 원본에서 추출에 새 데이터를 추가할 수 있습니다. 하지만 새 데이터를 추가하려면 먼저 데이터에 연결하여 새 데이터 원본을 만들어야 하며 파일 또는 데이터 원본에 있는 열이 추출에 있는 열과 일치해야 합니다.

## 파일에서 데이터 추가

파일 기반 데이터 원본에서 추출에 새 데이터를 추가할 수 있습니다. 추출의 파일 유형이 추가하려는 데이터의 파일 유형과 동일한 파일 유형일 때 이 옵션을 사용합니다. 또는 추출 파일(.hyper)에서 데이터를 추가할 수 있습니다. 예를 들어 매일 수행되는 작업에 대해 텍스트 파일이 생성될 수 있습니다. 각 날짜에 해당하는 정보를 추출에 추가하려 하고 원래 데이터 원본이 텍스트 파일인 경우 파일에서 데이터 추가 명령을 사용합니다.

1. 데이터 메뉴에서 데이터 원본을 선택한 다음 **추출** > 파일에서 데이터 추가를 선택합니다.
2. 새 데이터가 있는 파일을 찾아보고 선택합니다.
    
    **참고:** 기본적으로 추출의 원래 데이터 원본의 파일 형식이 사용됩니다. Tableau 데이터 추출에서 데이터를 추가하려면 파일 형식 드롭다운 목록을 클릭하고 **Hyper 추출(\*.hyper)**을 선택합니다.
3. 작업을 마쳤으면 확인을 클릭합니다.

## 데이터 원본에서 데이터 추가

이미 통합 문서에 열려 있는 다른 데이터 원본에서 추출에 새 데이터를 추가할 수도 있습니다. 추가하려는 데이터 원본의 데이터가 추출하기 전의 추출 데이터 원본과 일치하는 경우 이 옵션을 사용합니다. 예를 들어 과거 10년 간의 데이터가 있는 SQL Server 데이터베이스에서 추출을. 만들었지만 해당 데이터의 유지 관리 버전은 다른 SQL Server 데이터베이스에 저장되어 있습니다. 데이터 원본에서 데이터 추가 명령을 사용하여 추출에 새 데이터를 추가할 수 있습니다.

**참고:** 추출에 데이터를 추가하기 전에 데이터 원본에서 조인 또는 사용자 지정 SQL을 지정해야 합니다.

1. 데이터 메뉴에서 데이터 원본을 선택한 다음 추출 > 데이터 원본에서 데이터 추가를 선택합니다.
2. 대화 상자에서 추가할 데이터 원본을 선택합니다.
3. 작업을 마쳤으면 확인을 클릭합니다.

어느 옵션을 사용하더라도 추출에 새 행이 추가됩니다. 추가된 행 수의 요약을 확인하려면 데이터 메뉴에서 데이터 원본을 선택한 다음 추출 > 기록을 선택합니다.

**참고:** 이 추출을 새로 고치면 데이터가 원래 데이터의 데이터로 바뀝니다.