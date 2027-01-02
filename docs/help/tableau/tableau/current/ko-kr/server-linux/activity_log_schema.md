---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5454e48ce5595579839d772b85898d9c278706ba8676e9e66b5f9c8ae663b5f8
title: 작업 로그의 site 이벤트 유형 참조
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/activity_log_schema.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18b20cf4550b0297af35e08f7637667b082080b909705520e72b96bdc74b068c
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 작업 로그의 site 이벤트 유형 참조

이 항목에서는 작업 로그의 site 이벤트 유형 및 특성이 설명되어 있습니다.

## 이벤트 유형 세부 정보

다음 콘텐츠에서는 작업 로그의 site 이벤트 유형 및 특성에 대해 설명합니다.오른쪽에 있는 사전순으로 정렬된 이벤트 유형 목록을 사용하거나 **Ctrl/cmd-f** 키를 눌러 원하는 키워드로 바로 이동합니다.

**참고:** 이벤트의 타임스탬프는 ISO 8601 UTC를 기준으로 기록됩니다.

## 공통 특성

표에는 모든 작업 로그의 site 이벤트에 기록되는 공통 특성이 수록되어 있습니다.이벤트별 특성의 경우 이 항목의 개별 이벤트 표를 검토하십시오.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>actorUserId</td><td>정수</td><td>이벤트 시작을 야기한 동작을 수행한 사용자의 ID</td></tr><tr><td>actorUserLuid</td><td>문자열</td><td>이벤트 시작을 야기한 동작을 수행한 사용자의 LUID</td></tr><tr><td>eventOutcome</td><td>문자열</td><td>작업의 최종 결과를 나타냅니다.가능한 값은 다음과 같습니다.<ul><li><b>success:</b> 시도된 작업이 성공적으로 완료되었습니다.</li><li><b>unauthorized:</b> 작업을 시작한 사용자에게 작업을 수행할 권한이 없습니다.</li><li><b>client_error:</b> 클라이언트/호출자에서 기인한 원인으로 인해 작업이 실패했습니다.예를 들어 잘못된 API 요청 매개 변수, 클라이언트 연결 시간 초과, 정체 등의 원인이 있을 수 있습니다.</li><li><b>internal_error:</b> 예기치 않은 내부 오류로 인해 작업이 실패했습니다.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>문자열</td><td>이벤트 결과에 대한 추가 세부 정보를 제공합니다.</td></tr><tr><td>eventProcessedTime</td><td>문자열</td><td>작업 로그에서 이벤트를 사용할 수 있게 된 시점의 타임스탬프.이 특성은 2026년 3월의 Hyperforce 마이그레이션 이후에 기록된 이벤트에 적용됩니다.이벤트가 발생한 시점의 타임스탬프를 보려면 <code>eventTime</code> 특성을 사용합니다.</td></tr><tr><td>eventTime</td><td>문자열</td><td>이벤트가 발생한 시기의 타임스탬프</td></tr><tr><td>initiatingUserId</td><td>정수</td><td>시작한 사용자의 ID.이 값은 일반적으로 <code>actorUserId</code>와 동일하며 신뢰할 수 있는 티켓 또는 가장과 같은 위임된 인증의 경우에만 달라집니다.가장 인증 동안에는 세션을 시작한 관리 사용자의 ID 입니다.세션을 시작한 사용자가 없거나 세션이 존재하지 않는 경우 <code>initiatingUserId</code>는 <code>actorUserId</code>의 값을 사용합니다.</td></tr><tr><td>initiatingUserLuid</td><td>문자열</td><td>시작한 사용자의 LUID.가장의 경우 가장을 시작한 관리자의 LUID입니다.표준 로그인의 경우 값은 <code>actorUserLuid</code>와 같습니다.</td></tr><tr><td>licensingRoleName</td><td>문자열</td><td>이벤트가 발생한 시기의 사용자 라이선스 역할 이름</td></tr><tr><td>serviceName</td><td>문자열</td><td>vizportal, vizqlserver 또는 sitesaml과 같이 이벤트를 시작한 서비스의 이름입니다.</td></tr><tr><td>siteLuid</td><td>문자열</td><td>이벤트가 발생한 Tableau 사이트의 LUID</td></tr><tr><td>siteRoleId</td><td>정수</td><td>사용자의 사이트 역할 ID.값: 0 = SiteAdministratorExplorer, 1 = SupportUser, 2 = ExplorerCanPublish, 3 = Explorer, 7 = 게스트, 8 = 라이선스 없음, 9 = Viewer, 10 = Creator, 11 = SiteAdministratorCreator.</td></tr><tr><td>systemAdminLevel</td><td>정수</td><td>사용자가 시스템 관리자인지를 나타냅니다.값이 10이면 시스템 관리자이고 0이면 시스템 관리자가 아닙니다.</td></tr></tbody></table>

## add\_delete\_user\_to\_group

`add_delete_user_to_group` 이벤트는 그룹에서 사용자가 추가되거나 제거될 때 기록됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>groupId</td><td>정수</td><td>그룹의 ID</td></tr><tr><td>groupLuid</td><td>문자열</td><td>그룹의 LUID</td></tr><tr><td>groupOperation</td><td>문자열</td><td>그룹 작업(사용자를 그룹에 추가하거나 그룹에서 삭제)</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr><tr><td>userId</td><td>정수</td><td>사용자의 ID</td></tr><tr><td>userLuid</td><td>문자열</td><td>사용자의 LUID</td></tr></tbody></table>

## content\_owner\_change

`content_owner_change` 이벤트는 콘텐츠 소유자가 변경될 때 기록됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>contentId</td><td>정수</td><td>소유자가 변경된 콘텐츠의 ID</td></tr><tr><td>contentLuid</td><td>문자열</td><td>소유자가 변경된 콘텐츠의 LUID</td></tr><tr><td>contentName</td><td>문자열</td><td>소유자가 변경된 콘텐츠의 이름</td></tr><tr><td>contentType</td><td>문자열</td><td>콘텐츠 유형(예: data source, workbook 또는 view)</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr><tr><td>newOwnerId</td><td>정수</td><td>새로운 콘텐츠 소유자의 ID</td></tr><tr><td>newOwnerLuid</td><td>문자열</td><td>새로운 콘텐츠 소유자의 LUID</td></tr><tr><td>oldOwnerId</td><td>정수</td><td>이전 콘텐츠 소유자의 ID</td></tr><tr><td>oldOwnerLuid</td><td>문자열</td><td>이전 콘텐츠 소유자의 LUID</td></tr></tbody></table>

## create\_delete\_group

`create_delete_group` 이벤트는 그룹이 만들어지거나 삭제될 때 기록됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>groupDomain</td><td>문자열</td><td>그룹의 도메인(예: local)</td></tr><tr><td>groupId</td><td>정수</td><td>그룹의 ID</td></tr><tr><td>groupLuid</td><td>문자열</td><td>그룹의 LUID</td></tr><tr><td>groupName</td><td>문자열</td><td>사용 권한이 변경된 그룹의 이름</td></tr><tr><td>groupOperation</td><td>문자열</td><td>그룹 작업(create 또는 delete)</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr></tbody></table>

## create\_permissions

`create_permissions` 이벤트는 새로운 명시적 사용 권한 규칙이 만들어질 때 기록됩니다.

**참고:** 2024년 10월에 사용 중단되었습니다.대신 [set\_permissions](#set-permissions) 이벤트를 선택하십시오.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>authorizableType</td><td>문자열</td><td>사용 권한이 변경된 콘텐츠 유형(예: project 또는 workbook)</td></tr><tr><td>capabilityId</td><td>정수</td><td>기능의 ID.기능은 콘텐츠의 특정 부분에서 동작(예: 보기, 필터, 다운로드 또는 삭제)을 수행할 수 있는 능력을 말함</td></tr><tr><td>capabilityValue</td><td>문자열</td><td>기능의 설명</td></tr><tr><td>contentId</td><td>정수</td><td>사용 권한이 업데이트된 콘텐츠의 ID</td></tr><tr><td>contentLuid</td><td>문자열</td><td>콘텐츠 항목의 LUID</td></tr><tr><td>contentName</td><td>문자열</td><td>사용 권한이 업데이트된 콘텐츠의 이름</td></tr><tr><td>granteeId</td><td>정수</td><td>피부여자의 ID</td></tr><tr><td>granteeLuid</td><td>문자열</td><td>피부여자의 LUID</td></tr><tr><td>granteeType</td><td>문자열</td><td>피부여자의 유형(user 또는 group)</td></tr><tr><td>granteeValue</td><td>문자열</td><td>업데이트된 사용 권한 값(예: 'user allow' 또는 'group allow')</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr></tbody></table>

## delete\_all\_permissions

`delete_all_permissions` 이벤트는 콘텐츠에 대한 모든 명시적 사용 권한 규칙이 삭제될 때 기록되며 일반적으로 콘텐츠가 삭제될 때 기록됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>authorizableType</td><td>문자열</td><td>사용 권한이 변경된 콘텐츠 유형(예: project 또는 workbook)</td></tr><tr><td>contentId</td><td>정수</td><td>사용 권한이 업데이트된 콘텐츠의 ID</td></tr><tr><td>contentLuid</td><td>문자열</td><td>콘텐츠의 LUID</td></tr><tr><td>contentName</td><td>문자열</td><td>사용 권한이 업데이트된 콘텐츠의 이름</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr></tbody></table>

## delete\_permissions

`delete_permissions` 이벤트는 REST API를 통해 콘텐츠 항목에서 명시적 사용 권한 규칙이 제거될 때 기록됩니다.자세한 내용은 Tableau REST API 도움말에서 [사용 권한 메서드(영문)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_permissions.htm)를 참조하십시오.

다른 방식으로 사용 권한을 제거하면 다른 이벤트로 기록됩니다.

- 사용 권한 대화 상자에서 기능을 제거하면 피부여자의 전체 권한 집합이 대체되므로 `permissionType`이 `unspecified`인 `set_permissions` 이벤트로 기록됩니다.
- 콘텐츠 삭제는 `delete_all_permissions`로 기록됩니다.
- 사용자 또는 그룹 삭제는 `delete_permissions_grantee`로 기록됩니다.

모든 사용 권한 제거를 확인하려면 `set_permissions`, `delete_all_permissions` 및 `delete_permissions_grantee`를 모니터링하십시오.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>authorizableType</td><td>문자열</td><td>사용 권한이 변경된 콘텐츠 유형(예: project 또는 workbook)</td></tr><tr><td>capabilityId</td><td>정수</td><td>기능의 ID.기능은 콘텐츠의 특정 부분에서 동작(예: 보기, 필터, 다운로드 또는 삭제)을 수행할 수 있는 능력을 말함</td></tr><tr><td>capabilityValue</td><td>문자열</td><td>기능의 설명</td></tr><tr><td>contentId</td><td>정수</td><td>사용 권한이 업데이트된 콘텐츠의 ID</td></tr><tr><td>contentLuid</td><td>문자열</td><td>콘텐츠의 LUID</td></tr><tr><td>contentName</td><td>문자열</td><td>사용 권한이 업데이트된 콘텐츠의 이름</td></tr><tr><td>granteeId</td><td>정수</td><td>피부여자의 ID</td></tr><tr><td>granteeLuid</td><td>문자열</td><td>피부여자의 LUID입니다.피부여자가 최근에 삭제되었거나 LUID 조회 서비스를 사용할 수 없는 경우 이 값은 null일 수 있습니다.<code>granteeId</code> 특성은 항상 존재합니다.</td></tr><tr><td>granteeType</td><td>문자열</td><td>피부여자의 유형(user 또는 group)</td></tr><tr><td>granteeValue</td><td>문자열</td><td>업데이트된 사용 권한 값(예: 'user allow' 또는 'group allow')</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr></tbody></table>

## delete\_permissions\_grantee

`delete_permissions_grantee` 이벤트는 사용자 또는 그룹에 대한 모든 명시적 사용 권한 규칙이 삭제될 때 기록되며 일반적으로 사용자 또는 그룹이 삭제될 때 기록됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>granteeId</td><td>정수</td><td>피부여자의 ID</td></tr><tr><td>granteeLuid</td><td>문자열</td><td>피부여자의 LUID입니다.피부여자가 최근에 삭제되었거나 LUID 조회 서비스를 사용할 수 없는 경우 이 값은 null일 수 있습니다.<code>granteeId</code> 특성은 항상 존재합니다.</td></tr><tr><td>granteeType</td><td>문자열</td><td>피부여자의 유형(user 또는 group)</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr></tbody></table>

## display\_sheet\_tabs

`display_sheet_tabs` 이벤트는 통합 문서에서 "탭 뷰" 값이 업데이트될 때 기록됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>displayTabs</td><td>부울</td><td>통합 문서의 시트가 탭으로 표시되는지 여부를 나타냅니다.</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr><tr><td>workbookId</td><td>정수</td><td>통합 문서의 ID</td></tr></tbody></table>

## move\_content

`move_content` 이벤트는 콘텐츠가 이동될 때 기록됩니다(예: 프로젝트 간 통합 문서 이동).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>contentId</td><td>정수</td><td>소유자가 변경된 콘텐츠의 ID</td></tr><tr><td>contentLuid</td><td>문자열</td><td>소유자가 변경된 콘텐츠의 LUID</td></tr><tr><td>contentName</td><td>문자열</td><td>소유자가 변경된 콘텐츠의 이름</td></tr><tr><td>contentType</td><td>문자열</td><td>콘텐츠 유형(예: data source, workbook 또는 view)</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr><tr><td>newContainerLuid</td><td>문자열</td><td>새 컨테이너의 LUID</td></tr><tr><td>newContainerType</td><td>문자열</td><td>프로젝트와 같은 새 컨테이너 유형</td></tr><tr><td>oldContainerLuid</td><td>문자열</td><td>이전 컨테이너의 LUID</td></tr><tr><td>oldContainerType</td><td>문자열</td><td>프로젝트와 같은 이전 컨테이너 유형</td></tr></tbody></table>

## project\_lock\_unlock

`project_lock_unlock` 이벤트는 프로젝트 사용 권한이 잠기거나 잠금 해제될 때 기록됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>controllingProjectLuid</td><td>문자열</td><td>중첩된 프로젝트의 사용 권한을 제어하는 프로젝트의 LUID</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr><tr><td>projectLuid</td><td>문자열</td><td>프로젝트의 LUID</td></tr><tr><td>projectOperation</td><td>문자열</td><td>프로젝트 작업(lock 또는 unlock)</td></tr></tbody></table>

## set\_permissions

`set_permissions` 이벤트는 콘텐츠 항목에 대한 사용 권한 규칙이 생성되거나 업데이트될 때 기록되며, 일반적으로 사용 권한 대화 상자에서 변경 내용을 저장할 때 기록됩니다.사용 권한 규칙을 제거할 때도 이 이벤트로 기록되며, 이때 `permissionType`은 `unspecified`입니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>authorizableType</td><td>문자열</td><td><p>사용 권한이 변경된 콘텐츠 유형입니다(예: project 또는 workbook).</p></td></tr><tr><td>capabilityId</td><td>정수</td><td>기능의 ID.기능은 콘텐츠의 특정 부분에서 특정 동작(예: 보기, 필터, 다운로드 또는 삭제)을 수행할 수 있는 능력을 말합니다.</td></tr><tr><td>capabilityValue</td><td>문자열</td><td>기능의 설명</td></tr><tr><td>contentId</td><td>정수</td><td>사용 권한이 설정된 콘텐츠의 ID</td></tr><tr><td>contentLuid</td><td>문자열</td><td>콘텐츠 항목의 LUID</td></tr><tr><td>contentName</td><td>문자열</td><td>사용 권한이 설정된 콘텐츠의 이름</td></tr><tr><td>granteeId</td><td>정수</td><td>피부여자의 ID</td></tr><tr><td>granteeLuid</td><td>문자열</td><td>피부여자의 LUID입니다.피부여자가 최근에 삭제되었거나 LUID 조회 서비스를 사용할 수 없는 경우 이 값은 null일 수 있습니다.<code>granteeId</code> 특성은 항상 존재합니다.</td></tr><tr><td>granteeType</td><td>문자열</td><td>피부여자의 유형(user 또는 group)</td></tr><tr><td>granteeValue</td><td>문자열</td><td>사용 권한 설정 값(예: 'user allow' 또는 'group allow')</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr><tr><td>permissionType</td><td>문자열</td><td>사용 권한 유형입니다.<code>explicit</code> 값은 허용 또는 거부 규칙이 설정되었음을 의미합니다.<code>unspecified</code> 값은 규칙이 제거되었거나 상속됨으로 설정되었음을 의미합니다.</td></tr></tbody></table>

## update\_permissions

`update_permissions` 이벤트는 콘텐츠에 대한 명시적 사용 권한 규칙이 업데이트될 때 기록됩니다.

**참고:** 2024년 10월에 사용 중단되었습니다.대신 [set\_permissions](#set-permissions) 이벤트를 선택하십시오.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>authorizableType</td><td>문자열</td><td>사용 권한이 변경된 콘텐츠 유형(예: project 또는 workbook)</td></tr><tr><td>capabilityId</td><td>정수</td><td>기능의 ID.기능은 콘텐츠의 특정 부분에서 동작(예: 보기, 필터, 다운로드 또는 삭제)을 수행할 수 있는 능력을 말함</td></tr><tr><td>capabilityValue</td><td>문자열</td><td>기능의 설명</td></tr><tr><td>contentId</td><td>정수</td><td>사용 권한이 업데이트된 콘텐츠의 ID</td></tr><tr><td>contentLuid</td><td>문자열</td><td>콘텐츠의 LUID</td></tr><tr><td>contentName</td><td>문자열</td><td>사용 권한이 업데이트된 콘텐츠의 이름</td></tr><tr><td>granteeId</td><td>정수</td><td>피부여자의 ID</td></tr><tr><td>granteeLuid</td><td>문자열</td><td>피부여자의 LUID</td></tr><tr><td>granteeType</td><td>문자열</td><td>피부여자의 유형(user 또는 group)</td></tr><tr><td>granteeValue</td><td>문자열</td><td>업데이트된 사용 권한 값(예: 'user allow' 또는 'group allow')</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr><tr><td>permissionType</td><td>문자열</td><td>사용 권한 유형(explicit 또는 unspecified)</td></tr></tbody></table>

## update\_permissions\_template

`update_permissions_template` 이벤트는 프로젝트의 사용 권한 템플릿이 업데이트될 때 기록됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>authorizableType</td><td>문자열</td><td>사용 권한이 변경된 콘텐츠 유형(예: project 또는 workbook)</td></tr><tr><td>capabilityId</td><td>정수</td><td>기능의 ID.기능은 콘텐츠의 특정 부분에서 동작(예: 보기, 필터, 다운로드 또는 삭제)을 수행할 수 있는 능력을 말함</td></tr><tr><td>capabilityValue</td><td>문자열</td><td>기능의 설명</td></tr><tr><td>contentId</td><td>정수</td><td>사용 권한이 업데이트된 콘텐츠의 ID</td></tr><tr><td>contentLuid</td><td>문자열</td><td>콘텐츠의 LUID</td></tr><tr><td>contentName</td><td>문자열</td><td>사용 권한이 업데이트된 콘텐츠의 이름</td></tr><tr><td>granteeId</td><td>정수</td><td>피부여자의 ID</td></tr><tr><td>granteeLuid</td><td>문자열</td><td>피부여자의 LUID입니다.피부여자가 최근에 삭제되었거나 LUID 조회 서비스를 사용할 수 없는 경우 이 값은 null일 수 있습니다.<code>granteeId</code> 특성은 항상 존재합니다.</td></tr><tr><td>granteeType</td><td>문자열</td><td>피부여자의 유형(user 또는 group)</td></tr><tr><td>granteeValue</td><td>문자열</td><td>업데이트된 사용 권한 값(예: 'user allow' 또는 'group allow')</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr><tr><td>permissionType</td><td>문자열</td><td>사용 권한 유형입니다.<code>explicit</code> 값은 허용 또는 거부 규칙이 설정되었음을 의미합니다.<code>unspecified</code> 값은 규칙이 제거되었거나 상속됨으로 설정되었음을 의미합니다.</td></tr><tr><td>templateType</td><td>문자열</td><td>사용 권한을 변경하는 데 사용된 사용 권한 템플릿의 유형(예: workbook 또는 data source)</td></tr></tbody></table>

## user\_create\_delete

`user_create_delete` 이벤트는 사용자를 만들거나 삭제할 때 기록됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>forUserName</td><td>문자열</td><td>계정이 만들어지거나 업데이트되거나 삭제된 사용자의 이름</td></tr><tr><td>isError</td><td>부울</td><td>감사 시나리오가 성공적으로 완료되었는지 오류와 함께 실패했는지 여부를 나타냄</td></tr><tr><td>siteRole</td><td>문자열</td><td>사용자의 사이트 역할.사용자가 사이트에서 가질 수 있는 최대 액세스 수준을 결정함</td></tr><tr><td>targetUserId</td><td>정수</td><td>계정이 만들어지거나 업데이트되거나 삭제된 사용자의 ID</td></tr><tr><td>targetUserLuid</td><td>문자열</td><td>계정이 만들어지거나 업데이트되거나 삭제된 사용자의 LUID</td></tr><tr><td>userOperation</td><td>문자열</td><td>사용자에 대해 수행된 동작(create, delete 또는 site role change)</td></tr></tbody></table>