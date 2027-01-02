---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e25be8bb3993dbee2c071cc112e6eff9cffedf046719d538d08b47b0ff754893
title: LinkedIn Sales Navigator(사용 중단)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_linkedin_sales_navigator.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_linkedin_sales_navigator.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36a1ab71cc2963ec829604d8dad6088b7e93832e3392bd101152d47802e9c9d8
description: Connect Tableau to LinkedIn Sales Navigator and set up the data source (connector retiring).
products:
  - Tableau Desktop
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# LinkedIn Sales Navigator(사용 중단)

이 항목에서는 Tableau를 LinkedIn Sales Navigator 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

> [!WARNING]
> 
> **경고:** LinkedIn Sales Navigator 커넥터는 2026.3 릴리스(2026 가을)를 기준으로 사용 중지됩니다. 커넥터는 2023.1 릴리스를 기준으로 사용 중단되었습니다. 사용 중지되기 전까지는 이 커넥터를 사용할 수 있습니다. 커넥터가 사용 중지된 후에는 Tableau 사용자 인터페이스에서 제거되며 이 커넥터를 사용하는 모든 데이터 원본이 더 이상 예상대로 작동하지 않게 됩니다.

**참고:** Microsoft는 LinkedIn Sales API를 제한했으며, 그에 따라 대체 커넥터를 만드는 것도 제한됩니다. 자세한 내용은 이 Microsoft 설명서를 참조하십시오.

## 시작하기 전에

시작하기 전에 LinkedIn Sales Navigator 계정의 이메일 주소 또는 전화 번호와 암호를 준비하십시오.

Sales Navigator Enterprise 플랜 및 Sales Navigator 관리자 또는 보고 사용 권한이 필요합니다. 보고하는 사용자는 계약에 따라 Sales Navigator 시트를 소모하지 않습니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 LinkedIn Sales Navigator를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 로그인을 선택하여 기본 브라우저에서 LinkedIn에 인증하십시오.
    2. LinkedIn Sales Navigator 계정의 이메일 또는 전화 번호와 암호를 입력합니다.
    3. 로그인을 선택합니다.
    4. 브라우저 창을 닫으라는 알림이 나타나면 창을 닫습니다.
    5. LinkedIn Sales Navigator 연결 대화 상자에서 다음을 선택합니다.
    
    - 계약: 사용자 지정 또는 모두
    - 날짜 범위: 기준 고정
    
    7. 연결을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 LinkedIn에 액세스하는 데 문제가 있는 것입니다. 네트워크 또는 데이터베이스 관리자에게 문의하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 표준 연결을 선택하거나 고유한 사용자 지정 연결을 만듭니다.
        
        표준 연결 아래에 있는 일반적인 시나리오와 활용 사례를 나타내는 미리 정의된 테이블 및 조인 목록에서 선택할 수 있습니다. 또는 테이블 아래에서 원하는 테이블을 선택하거나 이름으로 테이블을 검색할 수 있습니다.
    3. 표준 연결 또는 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.

## 액셀러레이터 사용

액셀러레이터를 사용하면 Tableau Desktop 및 Tableau Cloud에서 주요 비즈니스 메트릭을 위해 특별하게 만들어진 정보 대시보드 디자인을 신속하게 구축할 수 있습니다. 자세한 내용은 [액셀러레이터를 사용하여 빠르게 데이터 시각화](https://help.tableau.com/current/pro/desktop/ko-kr/accelerators.htm)를 참조하십시오.

## 날짜 범위 선택이 성능에 영향을 미치는 방식

분석을 실행할 때 가능하면 많은 데이터를 수집하고 싶을 것입니다. Tableau는 데이터를 검색하기 전에는 특정 날짜 범위에 얼마나 많은 데이터가 있는지 알 수 없습니다. 이 때문에 처음에는 날짜 범위를 제한한 다음 성능을 평가한 후 범위를 확장해야 합니다.

## LinkedIn Sales Navigator 데이터 새로 고침

시트 탭을 클릭하면 Tableau에서 추출을 생성하고 데이터를 가져옵니다. Tableau Desktop은 LinkedIn Sales Navigator에 대한 추출만 지원합니다. 초기 추출에 다소 시간이 걸릴 수 있습니다.

새로 고치려면 데이터 > \[데이터 원본 이름\] > 추출 > 새로 고침을 선택합니다.