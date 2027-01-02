---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 550e09d525d92445c6672c73e7110f06c7e952d702909294314316c15515213f
title: 데이터 원본 페이지
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/environment_datasource_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/environment_datasource_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0311fe82b0a3fe3b24487bfa12b03bc494ff3947a00f0bbbc96bc01ebb0f754
description: "Understand the Data Source page areas: left pane, canvas, data grid, and metadata grid."
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본 페이지

Tableau에서 분석하는 동안 데이터 원본을 유연하게 수정할 수 있습니다. 이는 데이터에 대한 초기 연결을 설정한 후 Tableau가 안내하는 데이터 원본 페이지에서 수행할 수 있습니다. 또한 통합 문서의 아무 위치에서나 **데이터 원본** 탭을 선택하여 데이터 원본 페이지에 액세스할 수 있습니다.

데이터 원본 페이지는 일반적으로 왼쪽 패널, 캔버스, 데이터 그리드 및 메타데이터나 시맨틱 그리드의 네 가지 기본 영역으로 구성됩니다.

![왼쪽 패널, 캔버스, 데이터 그리드 및 메타데이터 그리드의 네 가지 기본 영역으로 구성된 데이터 원본 페이지입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/environ_workspace_datasource_page.png)

**A.** [왼쪽 패널](#Left): 연결된 데이터 원본과 데이터에 대한 기타 세부 정보를 표시합니다.

**B.** [캔버스](#Canvas): 논리적 계층 - 캔버스에 논리적 테이블 간의 관계를 만들 수 있는 논리적 계층이 열립니다.

**C.** [캔버스](#Canvas): 물리적 계층 - 논리적 계층에서 테이블을 두 번 클릭하여 테이블 간의 조인 및 유니온을 추가하는 물리적 계층으로 이동합니다.

**D.** [데이터 그리드](#Data): Tableau 데이터 원본에 포함된 데이터의 처음 1,000개 행을 표시합니다.

**E.** [메타데이터 그리드](#Metadata): 데이터 원본의 필드가 행으로 표시됩니다.

[맨 위로 이동](#top)

* * *

## 왼쪽 패널

데이터 원본 페이지의 왼쪽 패널에는 데이터에 대한 세부 정보가 표시됩니다. Tableau Desktop이 연결되는 데이터입니다. 왼쪽 패널을 사용하여 데이터 원본에 더 많은 연결을 추가하여 교차 데이터베이스 조인을 만들 수도 있습니다.

- 파일 기반 데이터인 경우 왼쪽 패널에 파일 이름과 파일의 워크시트가 표시됩니다.
- 관계형 기반 데이터인 경우 왼쪽 패널에 서버, 데이터베이스 또는 스키마와 데이터베이스의 테이블이 표시됩니다.
- 큐브(다차원) 데이터의 경우 왼쪽 패널이 나타나지 않습니다.

## 캔버스

Tableau에서 관계형 및 파일 기반 데이터 원본에 연결할 때 테이블을 캔버스 영역으로 끌어와 데이터 원본 설정을 시작할 수 있습니다. 캔버스는 논리적 계층과 물리적 계층이라는 두 개념적 계층으로 나뉩니다. 기본적으로 논리적 테이블 간의 관계를 보여주는 논리적 계층이 표시됩니다. 물리적 계층으로 전환하려면 논리적 테이블을 두 번 클릭하고 물리적 계층에서 테이블 간의 조인 및 유니온을 만들기 시작합니다.

도구 설명에 나타나는 설명이 논리적 테이블에 있을 수 있습니다. 이러한 도구 설명은 데이터 원본 탭에만 나타납니다.

설명을 추가하려면 캔버스에서 테이블을 선택한 후 하단 패널의 설명 옆에 있는 편집 아이콘(연필 모양)을 클릭합니다.

![필드에 대한 설명이 있는 테이블의 도구 설명이며 아래쪽 패널의 설명 섹션 주위가 하이라이트됨](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/environ_workspace_datasource_tabledescriptions.png)

웹 작성의 경우 설명의 모든 링크는 라이브 상태이며 클릭하여 직접 열 수 있습니다.

**큐브**

큐브 데이터 원본으로 작업할 때 데이터 원본 페이지의 상단 섹션에는 사용 가능한 카탈로그, 쿼리 및 큐브가 표시됩니다. 이를 통해 Tableau 내에서 큐브 원본의 데이터에 연결하고 분석할 수 있습니다.

### 데이터 원본 새로 고침

연결된 데이터 유형에 따라 변경 시 데이터를 업데이트할 수 있습니다. 예를 들어 데이터 추출에 연결한 경우 패널 왼쪽의 연결 영역 옆에 있는 **새로 고침** 단추로 추출을 새로 고칠 수 있습니다.

새로 고침 옵션에 대한 자세한 내용은 [데이터 원본 새로 고침](https://help.tableau.com/current/pro/desktop/ko-kr/refreshing_data.htm)을 참조하십시오.

데이터 추출 새로 고침에 대한 자세한 내용은 [추출 새로 고침](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_refresh.htm)을 참조하십시오.

## 데이터 그리드

Tableau 데이터 원본 내 데이터의 첫 행과 필드를 분석하려면 데이터 그리드를 사용하십시오. 데이터 그리드를 사용하면 필드 정렬 또는 숨기기, 필드명 바꾸기, 계산 만들기, 별칭 추가 등 Tableau 데이터 원본을 의미 있게 수정할 수 있습니다. 논리적 계층에서 작업하는 경우 선택한 테이블 관련 데이터를 볼 수 있습니다.

물리적 계층은 조인과 유니온으로 병합된 데이터를 표시합니다. 웹 데이터 커넥터, 추출 모드에 있는 파일 및 관계형 기반 데이터 원본인 경우 추출 전용 계산을 포함하여 그리드에서 추출 데이터에 액세스할 수 있습니다.

- 논리적 계층에서 선택한 테이블의 데이터가 표시됩니다.
- 물리적 계층에는 조인 및 유니온을 기반으로 병합된 데이터가 표시됩니다.

필드 선택

그리드에서 여러 필드를 선택하려면 한 열을 선택한 채로 마우스를 끌어 다른 열을 추가로 선택합니다.

모든 필드를 선택하려면 이 예와 같이 그리드의 왼쪽 위에 있는 영역을 클릭합니다.

![모든 필드를 선택하기 위해 그리드의 왼쪽 맨 위에서 클릭할 위치를 보여주는 다이어그램입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/environ_workspace_datasource_preview_click.png)

**참고:** 큐브(다차원) 데이터에는 그리드가 나타나지 않습니다.

## 메타데이터 그리드

메타데이터 그리드에는 데이터 원본의 필드가 행으로 표시되므로 시맨틱을 분석하고 필드명 바꾸기 또는 여러 필드 숨기기와 같은 작업을 수행할 수 있습니다. 큐브 데이터 또는 일부 추출 전용 데이터에 연결한 경우 기본적으로 메타데이터 그리드가 표시됩니다.