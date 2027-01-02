---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6fee95de095cb22b46cb879da5e36d7813856836698978e9cc5ddb0102ffc8c
title: "Creator: 웹에서 데이터 준비"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/creator_data_prep.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/creator_data_prep.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c772041ddd1fa8423ec1330048b63a8d00da95e8db50513f1257b99fc9cb68f9
description: As a Creator, prepare data on the web using the Data Source page in Tableau Cloud or Server.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 웹에서 데이터 준비

Tableau Cloud 또는 Tableau Server에서 데이터에 연결한 후에는 데이터 원본 페이지를 사용하여 데이터 원본을 설정하고 분석을 위해 데이터를 준비할 수 있습니다.Tableau에 적합한 방식으로 서식이 지정된 데이터를 준비하는 것이 Tableau에서 뷰를 작성하거나 분석을 수행하고 적절한 사람에게 올바른 정보를 전달하는 데 중요합니다.

이 문서에서는 브라우저에서 Tableau Cloud 또는 Tableau Server를 사용하여 데이터를 준비하는 것에 대해 설명합니다.Tableau는 Tableau Desktop과 동일하게 브라우저에서 분석을 위한 데이터를 준비할 수 있도록 많은 기능을 지원하지만 둘 사이에는 차이점이 있으며 구체적인 차이점에 대해서는 [웹 작성 및 Tableau Desktop 기능 비교](https://help.tableau.com/current/pro/desktop/ko-kr/server_desktop_web_edit_differences.htm)를 참조하십시오.

**데이터 새로 고침에 대한 참고 사항**: 게시된 **플랫 파일**(Excel 또는 텍스트)에 연결한 경우 해당 데이터는 수정된 경우에도 새로 고쳐지지 않습니다.데이터가 **온프레미스 서버**에 있으며 Tableau Desktop을 통해 웹에 게시된 경우 추출로 렌더링되며 새로 고쳐지지 않습니다.Tableau Desktop을 통해 게시된 데이터를 웹에서 최신 상태로 유지해야 한다면 Tableau Bridge를 사용할 수 있습니다.이러한 요구 사항에 대해 자세히 알아보려면 [데이터를 최신으로 유지](https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm) 및 [Bridge를 사용하여 데이터를 최신 상태로 유지](https://help.tableau.com/current/pro/desktop/ko-kr/qs_refresh_local_data.htm)를 참조하십시오.

## 데이터 원본 페이지 둘러보기

![Tableau Cloud의 데이터 원본 패널입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/online_datasource.png)

데이터 원본 페이지는 네 개의 부분으로 구성되어 있습니다. 

### A: 왼쪽 패널

데이터 연결에 대한 세부 정보를 표시합니다.예를 들어 Excel 기반 데이터의 경우 왼쪽 패널에 Excel 통합 문서 이름과 해당 통합 문서에 포함된 시트가 표시됩니다.데이터베이스의 경우 왼쪽 패널에 서버, 데이터베이스 또는 스키마와 데이터베이스의 테이블이 표시됩니다.

### B: 캔버스

대부분의 관계형 데이터와 파일 기반 데이터에 연결한 경우 하나 이상의 테이블을 캔버스 영역으로 끌어 놓아 분석할 테이블을 조인할 수 있습니다.

캔버스에서 동일한 데이터 원본 또는 여러 데이터 원본의 테이블을 조인할 수도 있습니다.

### C: 데이터 그리드

데이터 그리드를 사용하여 필드를 검토하거나 이름을 바꾸고, 계산을 만들거나, 변경 사항을 미리 볼 수 있습니다.

### D: 메타데이터 그리드

메타데이터 그리드 단추를 선택하면 데이터 원본의 필드가 행으로 표시됩니다.이 뷰는 데이터 원본의 구조를 파악할 때 도움이 됩니다.

## 데이터 원본 설정

데이터에 연결한 후 데이터 원본 페이지를 사용하여 데이터 원본을 설정하고 분석에 사용할 데이터를 준비합니다.분석을 시작하기 전에 다수의 선택적 구성을 수행할 수 있습니다.데이터 원본 페이지에서 수행한 구성에 따라 Tableau가 데이터를 해석하고 상호 작용할 때 사용할 데이터 원본이 만들어집니다.

[데이터 원본 계획](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_plan.htm)

[데이터 연관](https://help.tableau.com/current/pro/desktop/ko-kr/relate_tables.htm)

[사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)

[데이터 조인](https://help.tableau.com/current/pro/desktop/ko-kr/joining_tables.htm)

[데이터 유니온](https://help.tableau.com/current/pro/desktop/ko-kr/union.htm)

[필드를 날짜 필드로 변환](https://help.tableau.com/current/pro/desktop/ko-kr/data_dateparse.htm)

[데이터 피벗(열을 행으로)](https://help.tableau.com/current/pro/desktop/ko-kr/pivot.htm)

[데이터 해석기를 사용하여 Excel, CSV, PDF 및 Google 스프레드시트의 데이터 정리](https://help.tableau.com/current/pro/desktop/ko-kr/data_interpreter.htm)

### 데이터 그리드의 필드 편집 및 정렬

데이터 그리드에서 필드를 변경할 수 있습니다.필드의 이름을 바꾸고, 그룹화하고, 별칭을 만들고, 계산된 필드를 만들고, 데이터 유형을 변경하고, 측정값으로 변환할 수 있습니다.

[필드 유형 감지 및 명명 기능 개선 사항 이해](https://help.tableau.com/current/pro/desktop/ko-kr/data_clean_adm.htm)

[Tableau 계산 시작하기](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_create.htm)

[필드를 날짜 필드로 변환](https://help.tableau.com/current/pro/desktop/ko-kr/data_dateparse.htm)

[데이터 유형](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles_datatypes.htm)

[필드 유형: 차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles.htm)

## 데이터 원본 관리

[데이터 원본 편집](https://help.tableau.com/current/pro/desktop/ko-kr/howto_connect.htm)

[데이터 원본 새로 고침](https://help.tableau.com/current/pro/desktop/ko-kr/refreshing_data.htm)

[데이터 원본 바꾸기](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_replace.htm)

[데이터 원본 닫기](https://help.tableau.com/current/pro/desktop/ko-kr/close_connection.htm)

[데이터 원본 저장](https://help.tableau.com/current/pro/desktop/ko-kr/export_connection.htm)

[초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)