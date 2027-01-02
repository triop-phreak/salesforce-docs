---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 176a2969d001ca593b7e1096b549b3448ed6e909d2508fd5195b729ddc47f3f9
title: Tableau 뷰 Lightning 웹 구성 요소 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/lwc_tableau_view.md
canonical_url: https://help.tableau.com/current/online/ko-kr/lwc_tableau_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c35d3c84f632e8026abfc0be3e0d05f66e96dc4f8d999f7b4e99a0a63cd1a47
description: Configure a Tableau View Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 뷰 Lightning 웹 구성 요소 구성

Tableau 뷰 LWC(Lightning 웹 구성 요소)를 사용하면 Salesforce 고객이 내장된 Tableau 뷰를 Tableau Cloud 또는 Tableau Server에서 Salesforce Lightning 페이지로 끌어다 놓을 수 있습니다. Tableau 뷰 LWC는 앱, 홈 및 레코드 페이지뿐만 아니라 Experience Cloud 페이지에 내장할 수 있습니다.

Tableau LWC를 설정하고, 신뢰할 수 있는 URL을 추가하고, 원활한 인증 및 호스트 매핑을 설정하고, Lightning 페이지에 구성 요소를 추가하는 방법에 대한 지침은 [Tableau Lightning 웹 구성 요소 구성](https://help.tableau.com/current/online/ko-kr/lwc_seamless_auth.htm)을 참조하십시오.

Lightning 페이지에 Tableau 뷰 LWC를 추가했으면 구성 요소 필드를 구성합니다.

구성 요소 필드설명<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>구성 요소 필드</strong></td><td><strong>설명</strong></td></tr><tr><td>Tableau 뷰용 URL</td><td><p>이 항목은 반드시 입력해야 합니다. 내장하려는 Tableau 뷰의 URL을 입력합니다.</p><p>URL을 찾으려면 새 탭을 열고 내장하려는 Tableau 뷰를 찾습니다. <span class="uicontrol">공유</span>를 선택한 다음 <span class="uicontrol">링크 복사</span>를 선택합니다.</p><p><strong>참고</strong>: 통합 문서가 아닌 뷰에 대한 URL이어야 합니다.</p></td></tr><tr><td>싱글사인온 활성화</td><td>토큰 기반 인증을 사용하는 경우 이 확인란을 선택해야 합니다.</td></tr><tr><td>사이트 ID</td><td>이 필드는 <span class="uicontrol">Tableau 뷰</span> 필드에 사용된 URL에 호스트 매핑이 지정되지 않은 경우 원활한 인증을 위해 필요합니다. Tableau 사이트에 대한 호스트 매핑이 존재하는 경우 이 필드의 내용은 무시됩니다.</td></tr><tr><td>탭 표시</td><td>탭을 표시하려면 확인란을 선택합니다.</td></tr><tr><td>도구 모음 표시</td><td>툴바를 표시하려면 확인란을 선택합니다.</td></tr><tr><td>높이</td><td>높이입니다(픽셀 단위).</td></tr><tr><td>사용자 정의 쿼리 매개 변수</td><td>사용자 지정 매개 변수를 추가하고 뷰를 정적 필터링하는 데 사용됩니다. 필드명=필드 값으로 입력합니다(예: Manufacturer=3M 또는 Region=North).</td></tr><tr><td>UAF 정의 이름</td><td><strong>앱, 홈 및 레코드 페이지</strong><p>Tableau UAF Claims Definition(클레임 정의) 설정에서 구성된 UAF 클레임 정의 중에서 선택합니다.</p><p>정의를 추가하려면:</p><ol><li value="1"><p><span class="uicontrol">선택…</span>을 선택합니다.</p></li><li value="2"><p>화살표를 사용하여 사용 가능한 정의를 <span class="uicontrol">선택됨</span> 필드로 이동합니다.</p></li><li value="3"><p><span class="uicontrol">확인</span>을 선택합니다.</p></li></ol><p><strong>Experience Cloud 페이지</strong></p><p>UAF 클레임 정의 이름의 쉼표로 구분된 목록을 입력합니다. 정의 이름을 복사하려면 Salesforce 앱에서 <span class="uicontrol">Tableau UAF Claims Definition(Tableau UAF 클레임 정의)</span> 설정 페이지로 이동하고 <span class="uicontrol">복사</span>를 선택합니다.</p></td></tr><tr><td>디버그 모드</td><td>디버그 모드를 켜려면 확인란을 선택합니다.</td></tr><tr><td>강제 새로 고침 토글</td><td>문제를 해결할 때 이 확인란을 선택 또는 선택 취소하여 전체 Lightning 앱 빌더 페이지나 Lightning 페이지의 모든 구성 요소를 새로 고치는 대신 이 구성 요소만 새로 고칠 수 있습니다.</td></tr><tr><td>구성 요소 가시성 설정: 필터</td><td><p>구성 요소를 표시할 시기에 대한 필터를 만듭니다. 예를 들어 특정 사용자, 사용 권한 또는 장치 폼 팩터로 필터링할 수 있습니다.</p><p>필터를 추가하려면:</p><ol><li value="1"><span class="uicontrol">필터 추가</span>를 선택합니다.</li><li value="2"><span class="uicontrol">선택</span>을 사용해 필터링할 필드를 선택합니다.</li><li value="3">선택을 완료한 후 <span class="uicontrol">완료</span>를 선택합니다.</li><li value="4"><span class="uicontrol">완료</span>를 선택하여 필터를 저장합니다.</li></ol><p><strong>중요</strong>: 데이터 원본에 정의된 대로 필드명을 입력해야 합니다. 예를 들어, 데이터 원본이 영어인데 데이터 원본 필드가 사용자를 위해 일본어로 번역된 경우, 사용자는 원래 영어 필드명을 입력해야 합니다.</p></td></tr></tbody></table>

### 레코드 페이지에서만 사용할 수 있는 필드

다음 필드를 사용하면 최대 2개의 필드를 동적으로 필터링할 수 있습니다. 예를 들어, 확인란을 사용하여 '계정 ID'를 필터링하고 고급 필터를 사용하여 '주/시/도'를 필터링할 수 있습니다.

구성 요소 필드설명

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>구성 요소 필드</strong></td><td><strong>설명</strong></td></tr><tr><td>레코드 ID 필터링</td><td>레코드 ID를 사용하여 뷰의 동적 필터링에 사용됩니다. 뷰에 대한 데이터 원본의 필드명은 '레코드 유형 ID' 형식과 일치해야 하며 대/소문자를 구분합니다. 예를 들어 Lightning 페이지가 계정 레코드용인 경우 뷰의 필드명은 '계정 ID'로 지정되어야 합니다.</td></tr><tr><td>Tableau 동적 필터 이름</td><td>현재 레코드의 특정 필드를 사용하는 동적 필터링에 사용됩니다. 뷰의 데이터 원본에 필드명을 입력합니다.</td></tr><tr><td>Salesforce 동적 필터 값</td><td>현재 레코드의 특정 필드를 사용하는 동적 필터링에 사용됩니다. Salesforce 레코드에서 해당하는 필드를 선택합니다.</td></tr></tbody></table>

## Tableau 뷰 구성 요소 문제 해결

Tableau 뷰 Lightning 웹 구성 요소가 포함된 페이지에서 톱니바퀴 아이콘을 선택한 다음 페이지 편집을 선택합니다.

1. Tableau 뷰 Lightning 웹 구성 요소를 클릭하여 속성 편집기를 엽니다.
2. **Tableau 뷰용 URL** 필드에 통합 문서가 아닌 Tableau 뷰에 대한 유효한 URL이 포함되어 있는지 확인합니다. Tableau 뷰에 대한 공유 대화 상자를 열고 링크 복사를 선택합니다.
3. 싱글사인온 활성화 확인란을 선택해야 합니다.
4. 이 사이트에 대한 호스트 매핑이 저장되지 않은 경우 사이트 ID 필드를 확인합니다. **참고**: 사이트에 대한 호스트 매핑이 정의된 경우 사이트 ID 필드는 무시됩니다.

- Tableau Cloud의 경우 내장된 Tableau 뷰 공유 대화 상자에서 복사한 사이트 ID로 필드를 채워야 합니다.
- Tableau Server의 경우 필드가 비어 있어야 합니다.

다른 Tableau LWC와 원활한 인증 정보 및 문제 해결에 대한 자세한 내용은 [Tableau Lightning 웹 구성 요소 구성](https://help.tableau.com/current/online/ko-kr/lwc_seamless_auth.htm)을 참조하십시오.