---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b8889cb4721619ccdfb86ce21a7fbf94b87f2a3a7df489b861ece7856e0cb95
title: 웹 작성 및 Tableau Desktop 기능 비교
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/server_desktop_web_edit_differences.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/server_desktop_web_edit_differences.htm
source_site: help.tableau.com
content_type: documentation
content_hash: deb5c6436d672b0a12671f7e6e0530cad58bda6d3dc32dc29be54d2d8fcf838a
description: Compare web authoring and Tableau Desktop authoring features.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 웹 작성 및 Tableau Desktop 기능 비교

이 항목에서는 Tableau Desktop에는 익숙하지만 Tableau Server 및 Tableau Cloud 웹 작성 환경을 처음 접하는 사용자를 위해 Tableau Desktop과 유사한 방식으로 사용할 수 있는 웹 기능에 대한 요약 정보를 제공합니다.또한 두 환경의 근본적인 차이에 대해서도 설명합니다.

**참고:** 이 항목에서는 핵심적인 작성 기능을 요약하여 설명하며 데스크톱 환경과 웹 환경의 모든 차이점을 설명하지 않습니다.  

## 버전별로 나열된 기능

각 릴리스에 추가된 최신 웹 편집 기능의 목록을 보려면 [Tableau Desktop 및 웹 작성 릴리스 정보](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#whatsnew_desktop.htm) 및 [Tableau Cloud 릴리스 정보](https://help.tableau.com/current/online/ko-kr/whatsnew_online.htm)에서 웹 작성 섹션을 참조하거나 [Release Navigator](https://public.tableau.com/views/ReleaseNavigator-V21/FeaturesInVersionDash?:language=ko-KR&:display_count=n&:origin=viz_share_link) 비주얼리제이션을 확인하여 릴리스별 변경 내용을 필터링하고 비교하십시오.

## 웹 작성의 일반적인 차이점

- 작성 기능은 라이선스 수준에 따라 결정됩니다.각 라이선스 수준에서 수행할 수 있는 작업에 대한 개요는 [Tableau 사이트에서 수행할 수 있는 작업](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#web_author_overview.htm)을 참조하십시오.

- 뷰의 필드에 있는 마우스 오른쪽 단추 클릭 메뉴 작업에 액세스할 수 있지만 작업 공간의 모든 메뉴 동작에 액세스할 수 있는 것은 아닙니다.
- 웹 작성과 Tableau Desktop에 대한 바로 가기 키는 동일하지 않습니다.웹 작성 바로 가기 키 목록은 [웹 작성에 대한 바로 가기 키](https://help.tableau.com/current/pro/desktop/ko-kr/shortcut.htm#Shortcuts_webauth)를 참조하십시오.

## 웹 작성 기능

웹 환경에서 데이터에 연결하고 해당 데이터 원본에서 통합 문서를 만들거나 Tableau Desktop을 통해 게시된 데이터에 연결할 수 있습니다.웹에서 작성되거나 Tableau Desktop에서 게시된 뷰를 편집할 수 있습니다.

관리자는 사용자에게 제공할 웹 작성 기능을 사이트 수준에서 설정할 수 있습니다. Explorer는 통합 문서를 편집하고, 게시된 데이터 원본에서 새 통합 문서를 만들고, 게시된 데이터 원본에 연결하고, 뷰, 대시보드 및 스토리를 만들고 편집할 수 있습니다. Creator는 동일한 기능을 갖지만 새 통합 문서를 만들고, 웹에서 데이터에 연결하고, 데이터에 질문(Tableau Cloud에서) 및 대시보드 스타터를 사용하여 분석을 빠르게 시작할 수 있습니다.

### 데이터 관리

- **Creator**: 데이터 원본에 연결하거나, 파일(텍스트, Excel 및 Tableau 통합 문서)을 업로드하거나, 특정 데이터 원본에 대한 미리 작성된 대시보드 스타터 템플릿을 사용할 수 있습니다.자세한 내용은 [Creator: 웹에서 데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#creator_connect.htm)을 참조하십시오.
- **Creator**: 웹에서 데이터 원본 페이지를 사용하여 데이터를 준비할 수 있습니다.자세한 내용은 [Creator: 웹에서 데이터 준비](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#creator_data_prep.htm)를 참조하십시오.
    
    **참고**: 웹에서 데이터를 작성할 때 데이터 원본 페이지에 표시할 수 있는 행 수에는 브라우저에 따라 결정되는 제한이 있습니다.
    
    - Internet Explorer: 10,000개 행
    - 기타 브라우저: 100,000개 행
    
    브라우저와 관계없이 웹상의 데이터 원본 페이지에서 볼 수 있는 레코드의 총 수(행 x 열)는 **3백만** 개입니다.

- 일부 데이터 원본에 연결할 때 초기 SQL 실행
- 데이터를 연관시켜 여러 테이블의 데이터 결합
- 동일한 데이터 원본의 서로 다른 테이블에서 데이터를 조인하거나 서로 다른 데이터베이스에서 다중 연결 데이터 원본을 사용하여 데이터 조인
- 조인 계산 추가
- 데이터 통합(Union)
- 데이터 피벗
- 그리드의 값 복사(Ctrl+C 또는 Mac의 경우 Command-C)
- [데이터 원본 편집](https://help.tableau.com/current/pro/desktop/ko-kr/howto_connect.htm)
- 데이터 해석기를 사용하여 데이터 정리
- 사용자 지정 SQL 쿼리 만들기

- **Explorer**: 게시된 데이터 원본에 연결할 수 있습니다.

- 게시된 데이터 원본을 통합할 수 있습니다.
- 데이터 원본(게시된 통합 문서에 내장됨)을 별도의 게시된 데이터 원본으로 저장할 수 있습니다.
- 뷰의 측정값 집계를 변경할 수 있습니다.데이터 패널에서 측정값의 기본 집계를 변경할 수 있습니다.
- 스키마의 필드를 검색할 수 있습니다.
- 필드를 복제하거나, 숨기거나, 이름을 바꿀 수 있습니다.
- 필드의 데이터 유형을 변경할 수 있습니다.
- 측정값을 차원으로 그리고 그 반대로 변환할 수 있습니다.
- 불연속형 필드를 연속형 필드로 또는 그 반대로 변환할 수 있습니다.이 옵션은 측정값 및 날짜 차원에만 사용할 수 있습니다.
- 필드에 대한 새 지리적 역할을 할당할 수 있습니다.
- 차원 멤버에 대한 별칭을 만들 수 있습니다.
- 그룹을 만들고 편집할 수 있습니다.
- 집합 만들기 및 편집(조건부 집합은 사용할 수 없음)
- 매개 변수를 만들고, 편집하고, 제거할 수 있습니다.숫자 및 날짜 서식 지정과 매개 변수의 설명 추가는 웹에서 지원되지 않습니다.

### 분석

- 통합 문서에서 시트(뷰, 대시보드 및 스토리)를 만들고, 편집하고, 이름을 바꾸고, 복제하고, 지울 수 있습니다.
- [데이터에 질문 (Ask Data)](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data.htm) 을 사용하여 자동으로 뷰를 만들 수 있습니다.
- [데이터 설명](https://help.tableau.com/current/pro/desktop/ko-kr/explain_data.htm)을 사용하여 자동으로 뷰를 만들 수 있습니다.
- 스키마 검색을 사용하여 데이터 패널의 필드를 검색할 수 있습니다.
- 필드를 뷰, 행, 열 및 **마크** 카드의 다양한 마크 유형으로 끌어올 수 있습니다.
- **표현 방식**을 사용하여 뷰를 만들 수 있습니다.또는 데이터 패널에서 관심 필드를 선택하고 뷰 영역으로 끌어와 자동으로 "표현 방식" 뷰를 만들 수 있습니다.
- 도구 설명을 통해 기초 데이터를 볼 수 있습니다.
- 도구 설명 비주얼리제이션은 웹 뷰에서 작동하지만 Tableau Desktop에서 구성해야 합니다.스토리 또는 대시보드에 사용된 워크시트를 숨기는 것과 같은 방식으로 [도구 설명 비주얼리제이션 워크시트](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#viz_in_tooltip.htm#Hide)를 숨길 수 있습니다.
- [동작](https://help.tableau.com/current/pro/desktop/ko-kr/actions.htm)은 웹 뷰에서 작동하지만 Tableau Desktop에서 구성해야 합니다.
- 계산된 필드를 만들고 편집할 수 있습니다.
- 연속형 측정값에서 구간차원을 만들고 구간차원을 편집할 수 있습니다.
- 테이블 계산을 만들고 편집할 수 있으며 퀵 테이블 계산을 사용할 수 있습니다.
- 집합을 만들고 집합 컨트롤을 표시할 수 있습니다.웹 작성에서는 큐브 데이터 원본의 집합을 만들 수 없습니다.
- **분석** 패널을 사용하여 참조선, 추세선 및 기타 개체를 뷰로 끌어올 수 있습니다.참조선, 추세선 및 구간을 편집할 수 있습니다.연속형 축에 참조 분포를 만들고 구성할 수 있습니다.클러스터 추가와 예측 추가 및 수정은 웹에서 지원되지 않습니다.
- 뷰에서 마크를 선택하고 선택한 마크의 도구 설명에서 멤버 그룹화(클립 모양)를 클릭하여 그룹을 만들 수 있습니다.데이터 패널에서 기존 그룹을 편집할 수도 있습니다.
- 데이터 패널에서 한 차원을 다른 차원에 끌어다 놓아 계층을 만들 수 있습니다.**참고**: 필드가 폴더 내에서 이미 그룹화되어 있는 경우 계층을 만들 수 없습니다.
- 이동 및 Zoom 사용 여부 설정이나 맵 검색, 뷰 툴바 또는 맵 배율 표시를 비롯한 맵과 상호 작용하는 옵션을 변경할 수 있습니다.사용자가 맵에 단위를 지정할 수도 있습니다.
- 뷰에서 연속형 계층을 드릴업 및 드릴다운할 수 있습니다.연속형 계층이 있는 뷰에서 연속형 축의 머리글 근처를 마우스오버하여 + 및 - 컨트롤을 표시합니다.클릭하여 드릴다운하거나 드릴업합니다.
- 레이블, 총계 및 소계를 표시할 수 있습니다.
- 마크 레이블을 표시하고 숨기고 서식을 지정할 수 있습니다.
- 제목 및 캡션을 표시하고 숨길 수 있습니다.
- 필터 및 하이라이터 관련 카드를 표시하고 숨길 수 있습니다.
- 뷰의 머리글을 표시하고 숨기며 크기를 조정할 수 있습니다.
- X축과 Y축을 바꿀 수 있습니다.뷰의 축 크기를 변경할 수 있습니다.
- 뷰 크기를 변경할 수 있습니다.
- 뷰 또는 대시보드에 대한 뷰 툴바를 표시하고 숨길 수 있습니다.
- 크로스탭 뷰로 시트를 복제합니다.

### 필터링 및 정렬

- 데이터 하이라이트를 사용할 수 있습니다.
- 필터를 추가, 편집 및 제거하고 필터 컨트롤 레이아웃을 편집할 수 있습니다.
    
    **참고**: Tableau Cloud 또는 Tableau Server에서 데이터를 작성할 때 필터링할 수 있는 결과 수에 제한이 있습니다.서버에서 큰 도메인을 로드할 때 한 사용자가 성능에 미치는 영향을 제한하기 위해 처음 100개의 결과만 반환됩니다.
- 게시된 데이터 원본을 필터링할 수 있습니다.
- 여러 시트에 필터 적용
- 컨텍스트 필터(필터 선반의 컨텍스트에 추가 옵션) 및 종속 필터(뷰에 표시된 필터 컨트롤의 관련된 값만 옵션)를 만들 수 있습니다.
- 뷰의 총계에 테이블 계산 필터를 적용할 수 있습니다.
- 숨겨진 필드를 표시하고 뷰에서 필드를 제외하거나 제거할 수 있습니다.
- 뷰의 필드를 오름차순 또는 내림차순으로 정렬할 수 있습니다.행 또는 열 선반에서 차원을 마우스 오른쪽 단추로 클릭하여 정렬 대화 상자에 액세스할 수 있습니다.각 패널의 컨텍스트 내에 차원 값의 중첩된 정렬을 만들 수 있습니다.
- 헤더를 끌어 놓아 뷰 안에서 사용자 지정 정렬 순서를 만들 수 있습니다.

### 서식 지정

- 행 머리글의 너비와 열 머리글의 높이를 조정합니다.
- 라인 서식을 포함하여 통합 문서 서식을 편집할 수 있습니다.
- 워크시트 및 대시보드 제목을 편집할 수 있습니다.
- 축을 편집할 수 있습니다(뷰에서 축 두 번 클릭).사용 가능한 다른 옵션: **이중 축 동기화**, 축 범위 지우기(**재설정**) 및 눈금선 설정 옵션을 사용할 수 있습니다.필드의 상황에 맞는 메뉴(행 또는 열 선반에서 측정값 필드를 마우스 오른쪽 단추로 클릭)에서 **이중 축** 사용 여부를 설정할 수 있습니다.로그 배율은 양수 또는 대칭(0 및 음수 값 포함)일 수 있습니다.
- 숫자 형식(소수 자릿수, 비율, 1,000 단위 구분 기호, 단위 및 통화)을 편집할 수 있습니다.
- 요소, 마크 및 영역 주석을 만들고, 편집하고, 이동하고, 크기 조정할 수 있습니다.
- 가로 및 세로 레이아웃 컨테이너, 텍스트, 이미지, 탐색 단추, 웹 페이지 링크 및 대시보드 확장 프로그램을 포함하여 개체를 대시보드에 추가하고 편집할 수 있습니다.
- 투명한 워크시트 배경을 만들 수 있습니다(배경색을 없음으로 설정).투명한 워크시트와 투명한 필터, 하이라이터 및 매개 변수를 결합할 수 있습니다.
- 색상표를 변경할 수 있습니다.범주형 필드의 경우 특정 색상 및 사용자 지정 색상(16진수 코드 사용)을 데이터 항목에 할당할 수 있습니다.연속형 필드의 경우 시작 색상과 끝 색상에 대해 사용자 지정 색상(16진수 코드 사용)을 설정할 수 있습니다.
- 장치 관련 대시보드 레이아웃을 만들기, 다시 정렬 및 미리 보기
- 대시보드 항목의 정확한 크기, 위치 및 간격을 설정할 수 있습니다.
- 대시보드의 항목 주위에 여백, 테두리 및 배경색을 추가할 수 있습니다.
- 맵 뷰에서 배경 맵을 선택할 수 있습니다.
- 측정값별 범례.뷰에서 측정값에 대한 별도의 색상 범례를 만드는 경우 새로운 각 색상 범례에 기본 색상표가 할당됩니다.각 측정값에 대한 색상 범례를 변경하려면 색상 범례에서 드롭다운 화살표를 클릭하여 색상 편집 대화 상자를 열고 사용하려는 색상표를 선택합니다.자세한 내용은 [측정값별 범례](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#view_parts.htm#LegendsPerMeasure)를 참조하십시오.

## 관련 항목

[Tableau 사이트에서 수행할 수 있는 작업](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#web_author_overview.htm)

[사이트의 웹 작성 액세스 설정](https://help.tableau.com/current/server/ko-kr/web_author_enable.htm)

[웹 작성 시작](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#getstarted_web_authoring.htm)

[Creator: 웹에서 데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#creator_connect.htm)

[Creator: 웹에서 데이터 준비](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#creator_data_prep.htm)

[웹에서 뷰 작성](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#web_author_build_view.htm)

[웹 편집, 저장 및 다운로드 권한 허용](https://help.tableau.com/current/server/ko-kr/web_author_who.htm)