---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 258b46c05a9b87510c3aabde58a5e533ad7f28f8905e9adddc63eef073f0acb6
title: Oracle Eloqua
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_eloqua.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_eloqua.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95f16c657fd67de9916d0c8e80d1125da18d84c929fb1811ef80476099c9a884
description: Connect Tableau to Oracle Eloqua and set up the data source.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Oracle Eloqua

이 항목에서는 Tableau를 Oracle Eloqua에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

**참고:** 이 커넥터는 아래의 [Eloqua(사용 중단)](#Eloqua_\(deprecated\))에 설명된 사용 중단된 Eloqua 커넥터를 대체합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 다음과 같은 Eloqua 보안 그룹의 멤버여야 합니다.
    
    - Advanced Users - Marketing
    - API Users
- 회사 이름
- 사용자 이름
- 비밀번호

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Oracle Eloqua를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    1. 사용자, 비밀번호 및 회사를 입력합니다.
    2. **스키마**를 선택합니다.
    3. 로그인을 선택합니다.
        
        **참고:** 연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 Eloqua 관리자에게 문의하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. **데이터베이스** 드롭다운 목록에서 데이터베이스를 선택합니다.
    3. 테이블 아래에서 원하는 테이블을 선택하거나 검색 필드를 사용하여 테이블 이름을 검색합니다.
    4. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.

Eloqua(사용 중단)

> [!WARNING]
> 
> **경고:** Oracle Eloqua 커넥터는 2023.1 릴리스를 기준으로 사용 중단되었습니다. 사용 중지되기 전까지는 이 커넥터를 사용할 수 있습니다. 커넥터가 사용 중지된 후에는 Tableau 사용자 인터페이스에서 제거되며 이 커넥터를 사용하는 모든 데이터 원본이 더 이상 예상대로 작동하지 않게 됩니다. 사용 중단된 커넥터는 교체 커넥터를 사용할 수 있게 된 후 1~2번째 릴리스에서 사용 중지됩니다.

**중요:** 이 항목에서는 사용 중단된 커넥터에 대해 설명하며, 이들은 향후 릴리스에서 사용 중지될 예정입니다. 이 사용 중단된 커넥터가 사용 중지되면 이 설명서는 제거됩니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하고 확인하십시오.

- 다음과 같은 Eloqua 보안 그룹의 멤버여야 합니다.
    
    - Advanced Users - Marketing
    - API Users
- 회사 이름
- 사용자 이름
- 비밀번호

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Oracle Eloqua를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    1. 회사 이름, 사용자 이름 및 비밀번호를 입력한 다음 로그인을 선택합니다.
    2. 필터 유형을 상대 날짜 범위 또는 고정 날짜 범위로 선택한 다음 범위를 선택하거나 지정합니다.
    3. 연결을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 Eloqua 관리자에게 문의하십시오.
        
        자격 증명이 확인된 후 Eloqua 커넥터는 필요한 경우에만 인증 메시지를 표시합니다. 로그아웃 옵션은 인증 프로세스를 다시 시작합니다.
        
        ![Oracle Eloqua에 연결하기 위한 옵션이 있는 창입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example_eloqua_2.png)
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 테이블에서 테이블을 선택하고 캔버스 맨 위에 끌어 놓습니다.
    3. 시트 탭을 선택하여 분석을 시작합니다.
        
        시트 탭을 선택하면 Tableau에서 추출을 생성하고 데이터를 가져옵니다. Tableau Desktop은 Eloqua에 대한 추출만 지원합니다. 추출 항목을 새로 고침하여 데이터를 업데이트할 수 있습니다. 자세한 내용은 [데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm)을 참조하십시오.
        
        포함된 데이터 양에 따라 추출 생성에 시간이 걸릴 수 있습니다.

## 액셀러레이터 사용

액셀러레이터를 사용하면 Tableau Desktop 및 Tableau Cloud에서 주요 비즈니스 메트릭을 위해 특별하게 만들어진 정보 대시보드 디자인을 신속하게 구축할 수 있습니다. 자세한 내용은 [액셀러레이터를 사용하여 빠르게 데이터 시각화](https://help.tableau.com/current/pro/desktop/ko-kr/accelerators.htm)를 참조하십시오.

날짜 범위 선택이 성능에 영향을 미치는 방식

분석할 때 최대한 많은 데이터를 수집하고 싶겠지만 Eloqua에서 레코드를 검색할 때 시간이 많이 걸릴 수 있습니다. Tableau는 데이터를 검색하기 전에는 특정 날짜 범위에 얼마나 많은 데이터가 있는지 알 수 없습니다. 이 때문에 처음에는 날짜 범위를 제한한 다음 성능을 평가한 후 범위를 확장해야 합니다. 데이터 원본 페이지에서 날짜 범위를 수정할 수 있습니다. 연결에서 연결의 드롭다운 화살표를 선택하고 연결 편집을 선택합니다.

Eloqua에서 데이터를 검색할 때 걸리는 시간을 대략적으로 알 수 있도록 고속 연결을 사용하여 테스트를 수행했습니다. 이 표에서는 테스트 환경에서 지정된 수의 레코드를 검색하는 데 걸린 시간을 보여줍니다. 커넥터는 요청당 1000개의 레코드를 검색합니다.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">레코드 수</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>검색 시간</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>50,662개 레코드</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>3분 17초</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>95,214개 행</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>6분 14초</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>194,679개 행</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>12분 55초</p></td></tr></tbody></table>

Eloqua 제한

### 필드 제한

일부 Eloqua 테이블을 250개 이상의 필드로 사용자 지정할 수 있습니다. 현재 Tableau는 처음 250개 필드만 검색하고 나머지는 무시합니다. Events, Custom Objects, Contracts 또는 Accounts 테이블을 선택할 때 Tableau는 검색할 수 있는 필드보다 더 많은 필드가 있는 경우 경고를 표시합니다.

### 일별 테이블 요청 제한

Tableau에서 요청한 각 테이블은 일별 Eloqua 요청 제한(2000)을 기준으로 카운트됩니다. 이 제한이 초과되면 Eloqua 작업에서 Tableau를 비활성화할 수 있으며, 이 경우 계정 소유자에게 연락이 갑니다. Eloqua Marketing Operations Center를 사용하여 Eloqua에서 일별 사용량을 모니터링할 수 있습니다.

### 증분 새로 고침

이제 "작업 - 모두"를 제외한 모든 작업 레이블에 대해 증분 새로 고침을 구현할 수 있습니다. 자세한 내용은 [추출 새로 고침](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_refresh.htm)을 참조하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.