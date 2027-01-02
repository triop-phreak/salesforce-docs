---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b120abf3d169122470ce62378a06ac07bc94f77bd852a4ade329cb24f339166
title: 내장된 데이터 원본 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_eds.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_eds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6e36129e744bf72a09a51608062eba062fb031e06261c6e6951d7ae20581a41
description: Use embedded data sources with Tableau Bridge.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 내장된 데이터 원본 사용

Tableau Bridge는 EDS(내장된 데이터 원본) 및 게시된 데이터 원본을 지원합니다. EDS 지원을 통해 내장된 데이터 원본을 게시된 데이터 원본으로 변환하는 대신 Bridge가 필요한 기존 콘텐츠를 있는 그대로 마이그레이션할 수 있습니다.

**참고**: 내장된 데이터 원본이 포함된 Bridge 추출 새로 고침 연결의 경우 여러 원본의 데이터를 결합할 수 있습니다. [다중 연결 시나리오](https://help.tableau.com/current/online/ko-kr/to_bridge_manage.htm)를 참조하십시오.

## 고려 사항

- Bridge는 클라이언트당 라이브 쿼리를 16개까지 지원할 수 있습니다. 내장된 데이터 원본 지원을 사용하면 더 많은 새로 고침이 가능해집니다.
- Tableau Bridge가 사이트 용량에 어떤 영향을 미칠 수 있는지에 대한 자세한 내용은 [Bridge 사이트 용량](https://help.tableau.com/current/online/ko-kr/to_bridge_site_capacity.htm)을 참조하십시오.
- 데이터가 통합 문서에 내장되면 해당 통합 문서에만 적용됩니다. 다른 Tableau Desktop 사용자는 연결할 수 없습니다. 개별적으로 게시된 데이터 원본의 경우와 같은 방법으로 추출 새로 고침 일정을 설정할 수 있습니다.
- 내장된 데이터 원본 각각에 별도의 데이터 연결이 있습니다. 동일한 원본 데이터에 연결하고 각 통합 문서에 고유한 새로 고침 일정이 있는 경우와 같이 중복된 데이터 복사본에 연결하면 성능이 저하될 수 있습니다.
- 데이터 원본에 대한 풀 매핑 및 사설망 허용 목록이 구성되면 기존 예약된 작업이 Bridge로 라우팅됩니다. 이는 내장된 데이터 원본의 네트워크 유형이 풀 매핑 및 사설망 허용 목록에 의해 결정되기 때문입니다.
- 게시된 데이터 원본은 일반적으로 장기간 실행되는 추출 새로 고침 작업에 가장 적합한 옵션입니다. 자세한 내용은 [Bridge 새로 고침 성능 최적화](https://help.tableau.com/current/online/ko-kr/to_bridge_eds_performance.htm)를 참조하십시오.
- Tableau Bridge를 사용하여 새로 고친 내장 추출은 라이브 쿼리를 사용합니다. 추출은 Tableau Bridge 클라이언트 컴퓨터가 아닌 Tableau Cloud 서버에 작성됩니다. 따라서 조직의 내장 추출 사용을 계획할 때는 라이브 쿼리 시간 초과를 고려하십시오. [시간 초과 제한](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm#timeout)을 참조하십시오.

### 제한 사항

- Bridge 레거시 일정은 지원되지 않습니다.
- 기본 풀은 내장된 데이터 원본을 지원하지 않습니다. 구성된 풀을 사용해야 합니다. 자세한 내용은 [Bridge 클라이언트 풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)을 참조하십시오.
- 연결이 내장된 데이터 원본인 경우 Bridge에서 파일 데이터(예: .cvs 및 .xlsx)에 대한 라이브 연결을 지원하지 않습니다.
- 내장된 데이터 원본 파일에 대한 추출 새로 고침은 Bridge Windows 클라이언트에서 지원됩니다. 내장된 데이터 원본에 대해 구성된 풀을 사용해야 하며 파일 경로는 UNC 형식을 사용해야 합니다. Tableau에서는 파일 크기를 5GB로 제한하는 것이 좋습니다.
- Linux 컨테이너용 Bridge에서 파일 데이터는 지원되지 않습니다.
- Tableau REST API를 사용하여 게시된 통합 문서 또는 API를 사용하는 도구(예: Content Migration Tool)는 데이터 원본이 내장된 경우 Tableau Bridge를 통한 데이터 새로 고침을 지원하지 않습니다.
    - 이 제한은 Tableau Cloud 웹 인터페이스 내에서 직접 '업로드' 옵션을 사용하여 수동으로 업로드한 통합 문서에도 적용됩니다.
    - UNC 경로를 가리키는 Excel 또는 플랫 파일의 경우 REST API를 사용하여 게시하면 [`FAKEPATH` 오류](https://help.salesforce.com/s/articleView?id=005232592&type=1)가 발생합니다. 이 문제는 API 기반 게시 프로세스가 Bridge 클라이언트의 로컬 또는 네트워크 파일 경로를 올바르게 확인할 수 없기 때문에 발생합니다.
    - 해결 방법: 내장된 Excel 데이터 원본을 Tableau Bridge에서 성공적으로 새로 고치려면 Tableau Desktop에서 직접 통합 문서를 게시해야 합니다. 또는 데이터 원본을 Tableau Cloud에 따로 게시한 다음 통합 문서를 게시된 데이터 원본에 연결하는 것이 좋습니다.

### 라이브 연결을 사용하여 내장된 데이터 원본 게시

1. 데이터 원본에 대한 풀 매핑을 설정합니다. 자세한 내용은 [Bridge 클라이언트 풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)을 참조하십시오.
2. Tableau Desktop에서 데이터 원본 연결을 라이브로 설정합니다.
3. 워크시트에서 서버 \> 통합 문서 게시를 클릭합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_eds_wb.png)

5. 통합 문서에 내장된 데이터 원본을 보려면 데이터 원본을 클릭합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_eds_ds.png)

7. 게시를 클릭합니다.

통합 문서가 게시되면 통합 문서에 포함된 데이터 원본을 사용하여 통합 문서가 렌더링됩니다.

### 추출 연결을 사용하는 내장된 데이터 원본

1. 데이터 원본에 대한 풀 매핑을 설정합니다. 자세한 내용은 [Bridge 클라이언트 풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)을 참조하십시오.
2. Tableau Desktop에서 데이터 원본 연결을 추출로 설정합니다.
3. 워크시트를 클릭하고 추출을 다른 이름으로 저장 양식에서 추출 데이터 원본의 이름을 입력합니다.
4. 워크시트에서 서버 \> 통합 문서 게시를 클릭합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_EDS_extract2.png)

6. (선택 사항) 데이터 원본 관리 메뉴에서 새로 고침 액세스를 허용하도록 선택합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_EDS_extract_access.png)

8. 게시를 클릭합니다.

통합 문서가 게시되면 통합 문서에 포함된 데이터 원본을 사용하여 통합 문서가 렌더링됩니다.

### 데이터 원본 편집

필요한 경우 통합 문서를 게시한 후 데이터 원본 탭이나 통합 문서에서 연결 유형을 라이브에서 추출로 변경할 수 있습니다. 통합 문서에서 연결 유형을 추출에서 라이브로 변경할 수도 있습니다.

데이터 원본 탭에서 연결 유형을 라이브에서 추출로 변경하려면 다음을 수행합니다.

1. 데이터 원본 탭으로 이동합니다.
2. 동작 메뉴에서 추출을 선택합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_eds_extract.png)

통합 문서에서 연결 유형을 라이브에서 추출로 변경하려면 다음을 수행합니다.

1. 보기 탭으로 이동합니다.
2. 통합 문서 편집을 클릭합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_eds_edit_workbook.png)

4. 왼쪽 하단에 있는 데이터 원본 탭을 클릭한 다음 오른쪽 상단의 추출을 클릭합니다.
5. 추출 만들기를 클릭합니다.

통합 문서 데이터 원본이 추출로 변경되면 작업이 자동으로 생성됩니다.

연결 유형을 추출에서 라이브로 변경하려면 통합 문서에서 연결을 변경하십시오. 데이터 원본 탭에서 데이터 원본을 추출에서 라이브로 변경해서는 안 됩니다.

1. 보기 탭으로 이동합니다.
2. 통합 문서 편집을 클릭합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_eds_edit_workbook.png)

4. 왼쪽 하단에 있는 데이터 원본 탭을 클릭한 다음 오른쪽 상단의 라이브를 클릭합니다.
5. 게시를 클릭하고 통합 문서 페이지를 새로 고칩니다.

### 새로 고침 작업 보기

작업 페이지에서 볼 수 있는 작업 유형은 여러 가지입니다.

Bridge를 사용하는 내장된 데이터 원본의 경우 추출 새로 고침/만들기 작업 유형을 볼 수 있습니다. Bridge 클라이언트를 사용하는 게시된 데이터 원본의 경우 Bridge 새로 고침 작업 유형을 볼 수 있습니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_eds_jobs2.png)

> [!IMPORTANT]
> 
> **참고**: 게시된 통합 문서 연결 유형을 라이브에서 추출로 변경하면 예약된 작업이 생성됩니다. 그러나 작업 유형만 봐서는 예약된 작업 새로 고침의 데이터 원본으로 Bridge 클라이언트가 사용되었는지 또는 지금 새로 고침을 실행할 시기인지 알 수 없습니다. 작업 유형은 추출 새로 고침/만들기로 나열됩니다.

### 추출 새로 고침

대부분의 클라우드 데이터 공급자가 호스팅하는 데이터의 추출을 Tableau Cloud에서 직접 새로 고칠 수 있습니다.

1. 데이터 원본이 게시된 Tableau Cloud 사이트에 로그인합니다.
2. 데이터 원본 페이지에서 새로 고치려는 데이터 원본 옆에 있는 추가 동작 아이콘(…)을 선택한 다음 메뉴에서 추출 새로 고침 또는 지금 추출 새로 고침을 선택합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_edsextract_refresh.png)

4. 추출 새로 고침을 선택하면 새로 고침이 예약되지만 새로 고침이 즉시 실행되지는 않습니다. 새로 고침을 실행하려면 추출 새로 고침 탭으로 이동하고 데이터 원본 옆에 있는 추가 동작 아이콘(…)을 클릭한 다음 지금 실행을 클릭합니다.

## 이 섹션의 다른 문서