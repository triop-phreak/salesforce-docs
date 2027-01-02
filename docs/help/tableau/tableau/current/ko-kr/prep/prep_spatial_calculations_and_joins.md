---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5ade0b64b96cf963ac41dde1fbce3b3a91acf5004ba5c9b5998361e4d8d192c
title: 공간 계산 및 조인 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/prep/prep_spatial_calculations_and_joins.md
canonical_url: https://help.tableau.com/current/prep/ko-kr/prep_spatial_calculations_and_joins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54f5443e94753a1591187143a3791f76c1b1fbcff6bf5025289c86bcb9c39943
description: Create spatial calculations and spatial joins in Tableau Prep.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 공간 계산 및 조인 만들기

_Tableau Prep Builder 버전 2026.1 이상과 웹에서 지원됩니다._

현재, Tableau Prep Builder에서 그리고 웹의 Tableau Prep에서 공간 파일 및 공간 데이터 원본에 연결할 수 있습니다.이제 버전 2026.1부터는 계산된 필드에 공간 함수를 사용하여 공간 데이터를 정리하고 변환할 수도 있습니다.조인 단계에서 공간 조인을 만들 수도 있습니다.그러면 복잡한 공간 작업을 Tableau Prep에서 수행할 수 있으므로 Tableau의 공간 데이터 분석에 대한 접근성과 효율성이 높아집니다.연결할 수 있는 공간 파일 형식 및 데이터베이스에 대한 자세한 내용은 [데이터에 연결](https://help.tableau.com/current/prep/ko-kr/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types)에서 '공간 파일 및 데이터베이스에 연결'을 참조하십시오.

Tableau Prep에서는 Tableau Desktop과 동일한 공간 계산 함수를 대부분 지원합니다.예를 들어 MAKEPOINT 함수를 사용하여 위도 및 경도 필드 데이터를 텍스트 파일의 Tableau 요소 값으로 변환할 수 있습니다.VALIDATE 함수를 사용하여 점, 다각형 또는 라인 필드 값의 위상적 정확성을 확인합니다.이러한 계산을 만들어 달라고 Tableau Agent에 요청할 수도 있습니다.

Tableau에서 공간 데이터를 조인하면 귀중한 리소스가 소비되고 전체 성능에 영향을 미칠 수 있습니다.Tableau Prep에서 공간 조인을 수행하면 이 프로세스를 미리 처리하여 공간 분석을 시작하기 전에 정리된 공간 데이터로 비주얼리제이션 작성을 간소화할 수 있습니다.

## 제한 사항

Tableau Prep은 Tableau Desktop과 동일한 많은 공간 기능과 함수를 지원하지만 몇 가지 제한 사항이 있습니다.

- Tableau Agent는 공간 계산을 만들 수 있지만 공간 조인은 아직 만들지 못합니다.
- .mif 및 .shp 파일은 웹 작성 환경에 업로드할 수 없습니다.
- Tableau Prep은 Tableau 공간 값을 WKT(잘 알려진 텍스트 형식), GeoJSON 또는 기타 공간 데이터 유형 형식으로 변환할 수 없습니다.
- 다각형에서 구멍을 제거하거나 다각형을 폴리라인으로 변환하는 것과 같은 고급 공간 처리는 이 기능에서 지원되지 않습니다.
- Tableau Prep의 공간 조인은 공간 필드 유형에 대한 조인만 지원합니다.텍스트 파일의 경도 및 위도 필드와 같은 비공간 데이터를 공간 데이터와 조인하려면 먼저 해당 데이터에 대한 공간 함수를 사용하여 계산된 필드를 만들어야 합니다.예를 들어 MAKEPOINT 공간 함수를 사용하여 위도 및 경도 필드 데이터를 점 필드로 변환할 수 있습니다.
- 공간 데이터가 포함된 흐름은 .hyper 파일 또는 게시된 데이터 원본으로만 출력할 수 있습니다.다른 출력 유형은 현재 지원되지 않습니다.
- 공간 UNION 함수(Tableau Prep 버전 2026.3 이상)를 사용하여 계산된 필드에서 공간 유니온을 수행할 수 있지만, 현재 유니온 단계에서 직접 공간 유니온을 수행하는 것은 지원되지 않습니다.

## 공간 계산 만들기

공간 함수를 사용하여 경도 및 위도 필드나 위치를 나타내는 기타 필드(예: 우편번호, 국가 이름 등)를 공간 필드 유형으로 변환할 수 있습니다.Tableau Prep은 다음과 같은 공간 함수를 지원합니다.이러한 함수 및 구문에 대한 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [공간 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_spatial.htm)를 참조하십시오.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><b>함수</b></td><td><b>구문</b></td><td><b>용도</b></td></tr><tr><td>AREA</td><td><code>AREA(Spatial Polygon, 'units')</code></td><td><p>토지 가치 계산</p><p>예: 부동산 필지의 총 면적을 산정하여 평당 가격을 계산합니다.</p></td></tr><tr><td>BUFFER</td><td><code>BUFFER(Spatial point, distance, 'units')</code></td><td><p>상권 분석</p><p>예: 신규 매장 위치 주변에 10마일(약 16km) 반경의 '유입권'을 설정하여 주행 거리 내에 거주하는 고객을 파악합니다.</p></td></tr><tr><td>DIFFERENCE</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td><td><p>영역 제외</p><p>예: 영업 지역 다각형을 가져와 산림 보호 구역이나 경쟁업체의 구역을 '제외'하여 실제 과세 대상 지역을 찾습니다.</p></td></tr><tr><td>DISTANCE</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td><td><p>배송 최적화</p><p>예: 창고에서 배송 허브까지의 거리를 계산하여 '국내' 배송 요금을 초과하는 모든 배송을 표시합니다.</p></td></tr><tr><td>INTERSECTION</td><td><code>INTERSECTION (spatial, spatial)</code></td><td><p>공유 공간 찾기</p><p>예: 서로 다른 두 야생 동물 서식지가 만나는 구체적인 중첩 지역을 확인하여 종 간 상호 작용을 연구합니다.</p></td></tr><tr><td>INTERSECTS</td><td><code>INTERSECTS (geometry1, geometry2)</code></td><td><p>데이터 필터링</p><p>예: true 또는 false를 반환합니다.이를 필터로 사용하여 특정 '고성장' 학군에 속하는 매장 위치만 유지합니다.</p></td></tr><tr><td>LENGTH</td><td><code>LENGTH (geometry,'units')</code></td><td><p>인프라 계획</p><p>예: 광섬유 케이블 경로의 총 거리를 측정하여 네트워크 확장 시 필요한 자재 비용을 추정합니다.</p></td></tr><tr><td>MAKELINE</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td><td><p>물류 경로 설정</p><p>예: 출발 공항과 목적지 사이의 단축 거리를 생성하여 전 세계 항공 경로를 시각화합니다.</p></td></tr><tr><td>MAKEPOINT</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td><td><p>원시 데이터 지오코딩</p><p>예: 위도 및 경도 좌표로 구성된 스프레드시트를 Tableau가 매핑할 수 있는 실제 지리적 점으로 변환합니다.</p></td></tr><tr><td>OUTLINE</td><td><code>OUTLINE(spatial polygon)</code></td><td><p>경계 하이라이트</p><p>예: 복잡한 도시 형태의 경계를 추출하여 맵 오버레이를 위한 깔끔한 '경계선'을 만듭니다.</p></td></tr><tr><td>SHAPETYPE</td><td><code>SHAPETYPE(geometry)</code></td><td><p>데이터 감사</p><p>예: 공간 열에 점, 라인 또는 다각형 중 어떤 유형이 포함되어 있는지 확인하여 다른 데이터와 조인하기 전에 데이터 집합의 일관성을 유지합니다.</p></td></tr><tr><td>SYMDIFFERENCE</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td><td><p>변화 감지</p><p>예: 2020년과 2024년의 홍수 지역 맵을 비교하여 한 해에만 침수된 지역 및 두 해 모두 침수되지 않은 지역을 찾습니다.</p></td></tr><tr><td>PARSE_WKT(버전 2026.3 이상)</td><td>PARSE_WKT(wkt_string)</td><td><p>WKT(Well-Known Text) 문자열 표현을 유효한 공간 기하 도형 개체로 변환합니다.</p><p>예: .csv 파일에 있는 일별 차량 GPS 로그의 경계 좌표를 공간 개체로 변환합니다.</p></td></tr><tr><td>UNION(버전 2026.3 이상)</td><td><p>UNION(기하 도형1, 기하 도형2)</p><p>또는</p><p>UNION(UNION(기하 도형1, 기하 도형2),기하 도형3)</p></td><td><p>두 공간 기하 도형을 병합된 단일 공간 기하 도형 개체로 결합합니다.3개 이상의 공간 기하 도형을 결합하려면 함수를 중첩하면 됩니다.</p><p>예: 개별 영역 다각형 필드를 하나의 연속형 기하 도형으로 병합하여 통합된 외곽 경계를 만든 다음 내부 중복 경계를 제거하면 후속 공간 조인을 실행하거나 총 포함 면적을 계산할 수 있습니다.</p></td></tr><tr><td>VALIDATE</td><td><code>VALIDATE(spatial geometry)</code></td><td><p>데이터 정리</p><p>예: 점, 선분 및 다각형(예: 우편번호, 시(도시), 시/도 등)이 유효한지 아니면 손상되었는지 확인합니다.이 함수를 사용하면 흐름을 중단할 수 있는 손상된 도형을 걸러낼 수 있습니다.이 계산을 실행하는 데 다소 시간이 걸릴 수 있습니다.</p></td></tr></tbody></table>

### 공간 데이터를 위해 계산된 필드 만들기

1. 공간 데이터가 포함된 데이터 원본에 연결합니다.
2. 프로필 패널 툴바에서 계산된 필드 만들기를 클릭하거나 프로필 카드 또는 데이터 그리드에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 사용자 지정 계산을 선택합니다.
3. 계산 에디터에서 계산의 이름을 입력하고 참조 필드 드롭다운 메뉴에서 공간을 선택합니다.
    
    ![공간 계산 옵션을 보여주는 계산 에디터 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_spatial_calc_editor_264.png)
4. 계산하려는 공간 함수를 선택한 다음 식을 입력합니다.

예를 들어 위도 및 경도 값이 포함된 파일이 있고 매장으로부터 5마일(8km) 이내에 거주하는 인구 수를 계산하려는 경우, 아래와 같은 구문을 사용하여 BUFFER 함수로 계산된 필드를 만들 수 있습니다.

![BUFFER 공간 함수와 구문 예를 보여주는 Tableau Prep 계산 에디터입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_spatial_calc_editor_example_264.png)

## 공간 조인 만들기

공간 데이터에 대한 조인은 다른 조인 유형과 마찬가지로 조인 단계에서 수행합니다.데이터 원본에 공간 데이터가 포함되어 있고 필드에 지리 공간 데이터 유형 ![지질학적 또는 지리적 데이터 유형을 나타내는 지구본 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_spatial_geo_data_type_icon.png)이 할당된 경우 이제 조인 절에서 새 교차 연산자를 확인할 수 있습니다.공간 조인의 경우 Tableau Prep은 현재 제공되는 것과 동일한 조인 기능과 몇 가지 추가 기능을 지원합니다.Tableau Prep의 데이터 조인에 대한 자세한 내용은 [데이터 조인](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm#join-your-data)을 참조하십시오.

Tableau Prep은 데이터 집합에서 지리 공간 필드를 식별할 때, 기본적으로 일치하는 필드에 교차 조인 유형을 적용합니다.추가적인 지리 공간 필드 일치는 조인 절 권장 사항 섹션에 표시되며, 해당 항목을 클릭하여 추가할 수 있습니다.

공간 조인의 경우 교차 연산자를 마우스오버하면 조인에 대한 시각적 도구 설명이 표시됩니다.조인 결과 요약 섹션에 나타나는 Tableau Desktop에서 미리 보기 단추를 클릭하여 Tableau Desktop에서 결과를 확인합니다.

![조인 절 및 결과, 시각적 도구 설명, 'Tableau Desktop에서 미리 보기' 단추가 표시된 Tableau Prep 조인 설정 패널입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_spatial_join_clause.png)

공간 필드 유형에서만 조인할 수 있습니다.비공간 데이터를 공간 데이터와 조인해야 하는 경우, 공간 함수 중 하나를 사용하여 비공간 데이터에 대한 계산된 필드(예: 경도 또는 위도 필드)를 만든 다음 조인을 만들 수 있습니다.

지원되는 공간 조인은 다음과 같습니다.

- 점 대 점
- 점 대 라인
- 점 대 다각형
- 라인 대 라인
- 라인 대 다각형
- 다각형 대 다각형

### 어떤 조인 유형이 필요합니까?

선택하는 조인 유형은 비주얼리제이션의 목표에 따라 달라집니다.

- **내부 조인**: 두 데이터 집합을 필터링하고 데이터 집합에 공통적으로 있는 기하 도형만 시각화하려면 이 조인 유형을 선택합니다.
- **왼쪽 또는 오른쪽 조인**: 한쪽 데이터 원본의 데이터를 필터링하고 다른 쪽 데이터 원본의 모든 기하 도형과 공통된 요소를 시각화하려면 이 조인 유형을 선택합니다.
- **외부 조인**: 두 데이터 원본의 모든 기하 도형을 시각화하려면 이 조인 유형을 선택합니다.

공간 조인은 Tableau Prep의 모든 조인 유형을 지원합니다.조인 유형에 대한 자세한 내용은 [데이터 조인](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm)을 참조하십시오.

### 공간 데이터 조인

공간 조인을 만들려면 다음 작업을 수행합니다.

1. 공간 데이터가 포함된 테이블을 두 개 이상 흐름 패널에 추가한 다음 관련 테이블을 선택하고 다른 테이블로 끌어와 조인 옵션이 표시되게 합니다.그러면 흐름에 새 조인 단계가 만들어집니다.
    
    ![끌어 놓기를 사용하여 데이터 원본을 조인하는 것을 보여주는 Tableau Prep 흐름 캔버스입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_spatial_join_drag_drop.png)
2. 조인 단계의 설정 탭에서 적용된 조인 절을 검토합니다.기본적으로 Tableau Prep은 지리 공간 필드의 일치를 위해 교차 연산자를 사용하여 조인 절을 만듭니다.필드 또는 연산자를 클릭하여 조인 절을 편집합니다.교차 연산자를 마우스오버하면 조인에 대한 시각적 도구 설명이 표시됩니다.
    
    ![조인 절을 편집할 수 있는 Tableau Prep의 '적용된 조인 절' 드롭다운 옵션입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_spatial_join_clause_dropdown.png)
3. 조인 유형 섹션에서 벤 다이어그램을 클릭하여 조인 유형을 변경합니다.
4. 조인 결과 요약 섹션에서 조인 유형 및 조인 조건의 결과로 포함되거나 제외된 필드 수를 확인합니다.조인 절 패널에서 조인 절의 각 필드에 있는 값을 확인할 수 있습니다.조인 절의 조건을 충족하지 못하는 값은 빨간색 텍스트로 표시됩니다.Desktop에서 미리 보기를 클릭하여 Tableau에서 결과를 테스트할 수도 있습니다.
    
    ![Tableau Prep 공간 조인 요약 결과입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_spatial_summary_join_results.png)
5. 조인 절 권장 사항 섹션에서 권장되는 조인 절 일치를 확인하고 적용된 조인 절 목록에 추가할 수 있습니다.