---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b549768ddafbb2ec6062be2925ed39d232458602ec28558543f895c37b0b4d0b
title: 사이트 콘텐츠 데이터 원본
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_insights_site_content.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_insights_site_content.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 129373980aaff3df90a2ee61d128447abc9b87dbf7eb3770a23db13818ebc8bf
description: Build custom views from the Site Content data source for governance of projects, data sources, and views.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트 콘텐츠 데이터 원본

사이트 콘텐츠 데이터 원본은 사이트의 프로젝트, 데이터 원본, 흐름, 통합 문서 및 뷰에 대한 필수 거버넌스 정보를 제공합니다. 콘텐츠 항목에 대해 제공되는 데이터는 해당 항목 유형에 따라 다를 수 있습니다. 고유 필드가 있는 항목 유형은 제목이 해당 항목 유형에 해당하는 폴더에 있습니다.

2023년 12월부터 사이트 콘텐츠 데이터 원본에 사이트의 Tableau Pulse 정보가 포함됩니다. 뷰를 만드는 동안 '메트릭' 폴더에서 Tableau Pulse 전용 필드를 찾을 수 있습니다.

**참고:** 사이트 콘텐츠 데이터 원본에 연결하는 사용자는 각 항목에 설정된 사용 권한에 관계없이 사이트의 모든 콘텐츠 항목에 대한 데이터를 볼 수 있습니다. 관리자가 아닌 사용자에게 배포할 계획이라면 이 점을 명심하십시오.

## 사용자 지정 뷰 만들기

사이트 관리자 또는 관리자 인사이트 프로젝트에 대한 액세스 권한이 있는 사용자는 Tableau Cloud에서 웹 작성을 사용하거나 Tableau Desktop을 통해 직접 관리자 인사이트 데이터 원본에 액세스하여 사용자 지정 뷰를 작성할 수 있습니다. 관리자 인사이트 데이터 원본에 대한 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

### 예: 사이트에 게시된 데이터 원본의 몇 퍼센트가 인증되었습니까?

사이트에서 게시된 데이터 원본의 인증된 비율을 표시하는 뷰를 만들려면 다음 단계를 따르십시오.

1. 사이트 콘텐츠 데이터 원본에 연결합니다.
2. 데이터 패널에서 Migrated Data (Count)(마이그레이션된 데이터(카운트))를 열 선반으로 끌어옵니다.
3. 데이터 패널에서 Data Source Content Type(데이터 원본 콘텐츠 유형)을 필터 선반으로 끌어오고 전체 확인란을 선택 해제한 다음 게시됨 확인란을 선택합니다.
4. 데이터 패널에서 Data Source Certified(인증된 데이터 원본)를 마크 카드의 색상으로 끌어옵니다.
5. 열 선반에서 CNT(Migrated Data)(CNT(마이그레이션된 데이터)) 필드를 마우스 오른쪽 단추로 클릭하고 퀵 테이블 계산 > 구성 비율을 선택합니다.

### 예: 태그별로 콘텐츠를 검토하려면 어떻게 해야 합니까?

사이트에서 태그가 지정된 콘텐츠를 표시하는 뷰를 만들려면 다음 단계를 따르십시오.

1. 사이트 콘텐츠 데이터 원본에 연결합니다.
2. 검색하려는 태그 값을 포함하는 매개 변수를 만듭니다. 매개 변수는 계산된 필드에 사용됩니다. 매개 변수를 만드는 방법에 대한 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [매개 변수 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/parameters_create.htm)를 참조하십시오.
3. 도구 모음에서 분석 > 계산된 필드 만들기를 클릭합니다.
    
    1. 이 계산을 사용하면 매개 변수 값이 전체 태그와 일치하는 콘텐츠만 반환됩니다.
        
        1. 이름:
            
            Tag Filter (Exact)
        2. 계산:
            
            CONTAINS(\[Tags\], "||" + <Your\_Parameter> + "||")
            
            **참고:** 모든 태그는 단일 문자열로 결합되며 이중 파이프(||) 문자로 구분됩니다.
    2. 이 계산을 사용하면 매개 변수 값이 \[Tags\] 문자열 내의 아무 곳에나 표시되는 콘텐츠를 반환합니다.
        
        1. 이름:
            
            Tag Filter (Wildcard)
        2. 계산:
            
            CONTAINS(\[Tags\], <Your\_Parameter>)
4. 데이터 패널에서 계산을 필터 선반으로 끌어옵니다.

## 더 많은 데이터 활용

Tableau Prep을 사용하면 다음 필드에서 사이트 콘텐츠 데이터 원본을 다른 관리자 인사이트 데이터 원본과 조인하여 사이트에 대한 더 많은 가시성을 확보할 수 있습니다. 여러 Tableau Cloud 사이트의 데이터를 분석하는 경우 "Site LUID = Site LUID"에서도 조인해야 합니다.

- "Item ID = Item ID" 및 "Item Type = Item Type"에서 사이트 콘텐츠를 TS 이벤트에 조인
- “Owner Email = User Email” 또는 “Owner Email = Item Parent Project Owner Email”에서 사이트 콘텐츠를 TS 사용자에 조인

자세한 내용은 Tableau Prep 도움말에서 [데이터 집계, 조인 또는 유니온](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm)을 참조하십시오.

## 데이터 스키마

다음 표에는 사이트 콘텐츠 데이터 원본에 포함된 필드가 나열되어 있습니다. 각 데이터 행은 고유한 콘텐츠 항목에 해당하며, 항목 LUID는 Tableau Cloud 사이트의 콘텐츠에 대한 고유 식별자입니다.

**참고:** 사이트 콘텐츠 데이터 원본에는 가상 연결 정보가 포함되지 않습니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>폴더</th><th>필드명</th><th>유형</th><th>설명</th></tr><tr><td rowspan="3">Data Source</td><td>Data Source Content Type</td><td>문자열</td><td>데이터 원본이 게시되었는지 내장되었는지를 나타냅니다. 데이터 원본이 아닌 항목에 대해서는 NULL이 됩니다.</td></tr><tr><td>Data Source Database Type</td><td>문자열</td><td>데이터베이스 연결 유형(예: mysql, postgres, sqlproxy 등)입니다. 데이터 원본이 아닌 항목에 대해서는 NULL이 됩니다.</td></tr><tr><td>Data Source Is Certified</td><td>부울</td><td>데이터 원본이 인증된 데이터 원본인지 여부입니다. 데이터 원본이 아닌 항목에 대해서는 NULL이 됩니다.</td></tr><tr><td rowspan="14">Dates</td><td>Created At</td><td>날짜/시간</td><td>항목을 만든 날짜 및 시간(UTC 기준)입니다.</td></tr><tr><td>Created At (Local)</td><td>날짜/시간</td><td>항목을 만든 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다.</td></tr><tr><td>Extracts Incremented At</td><td>날짜/시간</td><td>데이터 원본을 증분식으로 새로 고친 날짜 및 시간(UTC 기준)입니다. 증분식 새로 고침에만 해당됩니다.</td></tr><tr><td>Extracts Incremented At (Local)</td><td>날짜/시간</td><td>데이터 원본의 증분 새로 고침이 시작된 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다.</td></tr><tr><td>Extracts Refreshed At</td><td>날짜/시간</td><td>데이터 원본을 마지막으로 새로 고친 날짜 및 시간(UTC 기준)입니다. 전체 추출 새로 고침에만 해당됩니다.</td></tr><tr><td>Extracts Refreshed At (Local)</td><td>날짜/시간</td><td>데이터 원본의 마지막 새로 고침이 시작된 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다.</td></tr><tr><td>First Published At</td><td>날짜/시간</td><td>항목이 처음 게시된 날짜 및 시간(UTC 기준)입니다.</td></tr><tr><td>First Published At (Local)</td><td>날짜/시간</td><td>항목이 처음 게시된 날짜 및 시간이며, 설정한 표준 시간대 매개 변수에 따라 조정됩니다.</td></tr><tr><td>Last Accessed At</td><td>날짜/시간</td><td>뷰에 액세스하거나 데이터 원본에 연결하는 방식으로 항목에 마지막으로 액세스한 날짜 및 시간(UTC 기준)입니다.</td></tr><tr><td>Last Accessed At (Local)</td><td>날짜/시간</td><td>뷰에 액세스하거나 데이터 원본에 연결하는 방식으로 항목에 마지막으로 액세스한 날짜 및 시간이며, 설정한 표준 시간대 매개 변수에 따라 조정됩니다.</td></tr><tr><td>Last Published At</td><td>날짜/시간</td><td>항목이 마지막으로 게시된 날짜 및 시간(UTC 기준)입니다.</td></tr><tr><td>Last Published At (Local)</td><td>날짜/시간</td><td>항목이 마지막으로 게시된 날짜 및 시간이며, 설정한 표준 시간대 매개 변수에 따라 조정됩니다.</td></tr><tr><td>Updated At</td><td>날짜/시간</td><td>항목이 마지막으로 업데이트된 날짜 및 시간(UTC 기준)입니다.</td></tr><tr><td>Updated At (Local)</td><td>날짜/시간</td><td>항목이 마지막으로 업데이트된 날짜 및 시간이며, 설정한 표준 시간대 매개 변수에 따라 조정됩니다.</td></tr><tr><td rowspan="2">Hyperlinks</td><td>Item Hyperlink</td><td>문자열</td><td>사이트에 있는 항목의 전체 URL입니다. (항목에 대한 하이퍼링크를 만드는 데 유용함).</td></tr><tr><td>Site Hyperlink</td><td>문자열</td><td>Tableau Cloud 사이트의 루트 URL</td></tr><tr><td rowspan="17">Item</td><td>Description</td><td>문자열</td><td>항목의 텍스트 설명입니다. 뷰 항목에는 NULL이 적용됩니다.</td></tr><tr><td>Has Incremental Extract</td><td>부울</td><td>이 통합 문서 또는 데이터 원본에 대해 증분 추출을 수행할 수 있는지 여부입니다.</td></tr><tr><td>Has Refresh Scheduled</td><td>부울</td><td>통합 문서 또는 데이터 원본에 일정에 따라 새로 고쳐지는 추출이 있는지 여부입니다.</td></tr><tr><td>Has Refreshable Extract</td><td>부울</td><td><p>통합 문서 또는 데이터 원본에 새로 고칠 수 있는 추출을 사용할 수 있는지 여부입니다.</p><p>(예: REST API를 통해 게시된 .hyper 파일은 Tableau Cloud에서 새로 고칠 수 없으므로 해당 추출에는 False 레이블이 지정됩니다.)</p></td></tr><tr><td>Is Data Extract</td><td>부울</td><td>통합 문서 또는 데이터 원본에 추출이 포함되어 있는지 여부입니다.</td></tr><tr><td>Item ID</td><td>숫자</td><td>항목의 ID입니다. ID는 각 항목 유형 및 사이트 내에서 고유합니다.</td></tr><tr><td>Item LUID</td><td>문자열</td><td>항목의 LUID입니다. LUID는 각 항목 유형 및 사이트 내에서 고유합니다. 주로 REST API를 통해 콘텐츠를 참조하는 데 사용됩니다.</td></tr><tr><td>Item Name</td><td>문자열</td><td>항목의 표시 이름</td></tr><tr><td>Item Parent Project ID</td><td>숫자</td><td>통합 문서, 데이터 원본 등의 항목이 포함된 상위 프로젝트의 항목 ID입니다. 이 항목의 상위 프로젝트의 항목 ID입니다. (예: 통합 문서가 위치한 프로젝트의 항목 ID.)</td></tr><tr><td>Item Parent Project Level</td><td>문자열</td><td>이 항목의 상위 프로젝트에 대한 프로젝트 수준입니다. (예: 통합 문서가 위치한 프로젝트의 프로젝트 수준.)</td></tr><tr><td>Item Parent Project Name</td><td>문자열</td><td>항목의 상위 프로젝트 이름입니다. 예를 들어, 통합 문서가 위치한 프로젝트의 항목 이름입니다.</td></tr><tr><td>Item Parent Project Owner Email</td><td>문자열</td><td>상위 프로젝트 소유자의 이메일 주소</td></tr><tr><td>Item Revision</td><td>숫자</td><td>항목의 수정 버전 번호</td></tr><tr><td>Item Type</td><td>문자열</td><td>이 콘텐츠의 항목 유형입니다. 데이터 원본, 흐름, 프로젝트, 뷰 또는 통합 문서 중 하나입니다.</td></tr><tr><td>Owner Email</td><td>문자열</td><td>항목 소유자의 이메일 주소</td></tr><tr><td>태그</td><td>문자열</td><td>항목에 적용된 태그 목록입니다. 모든 태그는 단일 문자열로 결합되며 이중 파이프(||) 문자로 구분됩니다.</td></tr><tr><td>Top Parent Project Name</td><td>문자열</td><td><p>항목의 최상위 프로젝트 이름입니다. 예를 들어, 이 항목의 프로젝트 계층 구조에서 프로젝트 수준 0에 있는 프로젝트의 항목 이름입니다. 최상위 프로젝트인 경우 NULL이 됩니다.</p></td></tr><tr><td rowspan="4">-</td><td>Size (bytes)</td><td>숫자</td><td>항목의 바이트 단위 크기(GB의 경우 1,000,000,000으로 나누기)</td></tr><tr><td>Size (MB)</td><td>숫자</td><td>항목의 MB 단위 크기(GB의 경우 1,000으로 나누기)</td></tr><tr><td>Total Size (bytes)</td><td>숫자</td><td>항목의 바이트 단위 총 크기(GB의 경우 1,000,000,000으로 나누기)</td></tr><tr><td>Total Size (MB)</td><td>숫자</td><td>항목의 MB 단위 총 크기(GB의 경우 1,000으로 나누기)</td></tr><tr><td rowspan="7">Metric</td><td>Adjustable Filter Options</td><td>문자열</td><td>메트릭 정의에 조정 가능한 필터 옵션으로 추가된 필드이거나, 메트릭에서 선택한 필터 옵션입니다.</td></tr><tr><td>Has Definition Filters</td><td>문자열</td><td>정의 필터가 적용되었는지 여부입니다.</td></tr><tr><td>Metric Definition Aggregation</td><td>문자열</td><td>추적 중인 측정값에 대한 집계입니다.</td></tr><tr><td>Metric Definition Data Source ID</td><td>문자열</td><td>메트릭 정의가 연결된 데이터 원본</td></tr><tr><td>Metric Definition ID for Related Metric</td><td>문자열</td><td>메트릭과 관련된 정의</td></tr><tr><td>Metric Definition Number Format</td><td>문자열</td><td>메트릭 값의 형식</td></tr><tr><td>Metric Time Granularity</td><td>문자열</td><td>데이터가 집계되는 세부 수준</td></tr><tr><td rowspan="5">Project</td><td>Controlled Permissions Enabled</td><td>부울</td><td>프로젝트에 대한 자산 사용 권한 설정입니다. true이면 프로젝트 사용 권한이 잠기고 자산은 프로젝트 사용 권한 규칙을 상속합니다.</td></tr><tr><td>Controlling Permissions Project LUID</td><td>문자열</td><td>중첩된 프로젝트의 사용 권한을 제어하는 프로젝트의 LUID</td></tr><tr><td>Controlling Permissions Project Name</td><td>문자열</td><td>중첩된 프로젝트에 대한 사용 권한을 제어하는 프로젝트의 이름</td></tr><tr><td>Nested Projects Permissions Enabled</td><td>부울</td><td>중첩된 프로젝트에 대한 자산 사용 권한 설정입니다. true이면 중첩된 프로젝트 사용 권한이 잠기고 자산은 상위 프로젝트의 사용 권한 규칙을 상속합니다.</td></tr><tr><td>Project Level</td><td>숫자</td><td>계층 구조 내의 프로젝트 수준입니다. 값은 각 수준에 따라 1씩 증가합니다. 0 = 최상위 프로젝트, 1 = 최상위 프로젝트를 상위로 두고 있는 프로젝트, 2 = 최상위 프로젝트를 상위의 상위로 두고 있는 프로젝트, 기타 등등. 프로젝트가 아닌 항목의 경우 값은 NULL입니다.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>문자열</td><td>사용자와 연관된 사이트의 LUID입니다. 주로 REST API에서 사이트를 참조하는 데 사용됩니다.</td></tr><tr><td>Site Name</td><td>문자열</td><td>Tableau Cloud 사이트의 이름</td></tr><tr><td>-</td><td>Storage Quota (bytes)</td><td>숫자</td><td>Tableau Cloud 사이트의 저장소 용량(바이트)입니다.</td></tr><tr><td rowspan="4">View</td><td>View Title</td><td>문자열</td><td>뷰의 제목입니다. 뷰가 아닌 항목의 경우 값은 NULL입니다.</td></tr><tr><td>View Type</td><td>문자열</td><td>뷰의 유형입니다. 스토리, 대시보드 또는 시트 중 하나입니다. 뷰가 아닌 항목의 경우 값은 NULL입니다.</td></tr><tr><td>View Workbook ID</td><td>숫자</td><td>뷰의 상위 통합 문서의 ID입니다. 주로 하이퍼링크와 REST API에 사용됩니다. 뷰가 아닌 항목의 경우 값은 NULL입니다.</td></tr><tr><td>View Workbook Name</td><td>문자열</td><td>뷰의 상위 통합 문서의 표시 이름입니다. 뷰가 아닌 항목의 경우 값은 NULL입니다.</td></tr><tr><td>Workbook</td><td>Workbook Shows Sheets As Tabs</td><td>부울</td><td>통합 문서의 시트가 탭으로 표시되는지 여부입니다. 통합 문서가 아닌 항목의 경우 값은 NULL입니다.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>날짜/시간</td><td>관리자 인사이트 데이터 원본이 마지막으로 게시된 날짜 및 시간(UTC 기준)</td></tr><tr><td>Timezone</td><td>문자열</td><td>날짜를 표시할 표준 시간대를 지정합니다. 이 필드는 UTC로부터 오프셋할 시간을 결정하는 데 사용되는 정수 값을 나타냅니다. 일광 절약 시간 조정은 고려되지 않습니다.</td></tr></tbody></table>