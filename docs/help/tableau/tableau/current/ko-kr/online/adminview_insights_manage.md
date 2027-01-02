---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58be8e4fe32b64cba0453339c3ead2a54d707c46b64fe05fee3db6fdfdae2b82
title: 관리자 인사이트 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_insights_manage.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_insights_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e13733d2680ac11ab70db6be4c643b9964072c4b2d346ffde73c52db97b10f37
description: Manage the Admin Insights project, including access, data freshness, and updates to the Starter workbook.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 관리자 인사이트 관리

관리자 인사이트는 세심하게 조정된 데이터 원본과 사이트 데이터의 미리 작성된 통합 문서가 미리 채워져 있는 Tableau Cloud 전용 프로젝트입니다. 관리자 인사이트 프로젝트를 통해 제공되는 리소스를 사용하여 사이트에 대해 발생할 수 있는 다양한 일반 질문에 답할 수 있는 사용자 지정 뷰를 만들 수 있습니다.

## 관리자 인사이트와 관리 뷰

관리자 인사이트 프로젝트와 미리 작성된 관리 뷰(Tableau Cloud의 상태 페이지에서 액세스할 수 있음)는 모두 Tableau Cloud 사이트의 상태와 작업을 모니터링할 수 있는 유용한 도구입니다. 한 도구가 다른 도구를 대체하지 않습니다.

어떤 도구를 사용할지 결정하려면 다음을 검토하십시오.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">관리자 인사이트</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">관리 뷰</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>사이트 트래픽, 채택 및 도달</li><li>사용자 역할 및 로그인 작업</li><li>게시 관련 작업</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>일반적인 사이트 작업, 사이트 성능 및 디스크 공간 사용량</li><li>추출 성능</li><li>Tableau Bridge 트래픽 및 추출 관련 작업</li><li>문제 해결</li></ul></td></tr></tbody></table>

## 관리자 인사이트 프로젝트의 구성 요소

관리자 인사이트 프로젝트는 다음으로 구성됩니다.

- **관리자 인사이트 데이터 원본** - TS 이벤트, TS 사용자, 그룹, 사이트 콘텐츠, 비주얼리제이션 로드 시간, 작업 성능, 사용 권한, 구독 및 토큰. 조직에 있는 사용자 지정 계산이나 기타 데이터로 데이터를 보완해야 하는 경우 이러한 데이터 원본을 기반으로 새 데이터 원본을 만들 수 있습니다. 데이터 원본에 대한 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm#datasources)를 참조하십시오.
- **관리자 인사이트 스타터** - 관리자 인사이트 데이터 원본에 기반하는 대시보드를 포함하는 미리 작성된 통합 문서입니다. 이러한 대시보드는 사이트 배포 또는 조직과 관련된 질문을 보다 심층적으로 조사하여 해결할 수 있는 상세한 대시보드 및 뷰를 작성하기 위한 템플릿으로 사용하도록 만들어졌습니다. 이 대시보드에 대한 자세한 내용은 [미리 작성된 통합 문서 탐색](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm#dashboards)를 참조하십시오.
- **Tableau 시스템 계정** - Tableau 시스템 계정에 의해 관리자 인사이트 프로젝트의 데이터 원본이 업데이트됩니다. 이 계정에서 수행되는 이벤트는 데이터 원본에 표시되지 않지만 Tableau 시스템 계정은 기본적으로 관리자 인사이트 콘텐츠의 소유자로 나열됩니다. 이 계정은 관리자 인사이트 프로젝트에 관리자 인사이트 데이터를 제공하기 위해 존재합니다.

**참고:** 관리자 인사이트 프로젝트를 탐색 페이지의 기본 위치에서 다른 위치로 이동해서는 안 됩니다. 프로젝트를 이동하면 Tableau의 데이터 원본 업데이트가 중지됩니다. 프로젝트를 이동한 경우 변경 내용이나 게시한 콘텐츠를 백업하고 기능을 복원할 관리자 인사이트 프로젝트를 삭제합니다. 그러면 그다음 날 새 관리자 인사이트 프로젝트가 만들어집니다.

### 데이터 새로 고침 정보

관리자 인사이트 데이터 원본은 주어진 날짜에 사이트에 대한 최대 90일(또는 Advanced Management가 있는 경우 365일) 동안의 데이터를 기본적으로 포함합니다. 자세한 내용은 [Tableau Cloud의 Tableau Advanced Management 정보](https://help.tableau.com/current/online/ko-kr/itm_intro.htm)를 참조하십시오. 데이터 원본은 매일 또는 매주 업데이트될 수 있습니다. 관리자 인사이트 데이터 원본의 업데이트 빈도를 지정하려면 설정으로 이동하고 일반 탭에서 관리자 인사이트 업데이트 빈도로 스크롤합니다.

관리자 인사이트 스타터는 이러한 데이터 원본에 기반하기 때문에 통합 문서의 대시보드는 항상 최신 정보를 표시합니다. 주기적으로 Tableau는 통합 문서 자체를 업데이트합니다. 자세한 내용은 이 항목의 후반부에 나오는 [관리자 인사이트 스타터 업데이트](#updates)를 참조하십시오.

## 관리자 인사이트에 대한 액세스 공유

관리자 인사이트 콘텐츠는 처음에 사이트 관리자만 볼 수 있습니다. 조직의 다른 사이트 사용자가 자신의 요구 사항과 워크플로우에 따라 인사이트를 작성, 조정 및 확보할 수 있도록 이러한 사용자에게 액세스를 확장하는 것을 고려하고 궁극적으로 사용자가 자신의 콘텐츠를 보다 효율적으로 관리할 수 있게 만들어 주십시오. 사이트 관리자가 아닌 사용자에게 프로젝트 사용 권한을 확장하는 방법에 대한 자세한 내용은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#projectpermissions)을 참조하십시오.

## 관리자 인사이트 스타터 이동 또는 이름 바꾸기

미리 작성된 통합 문서인 관리자 인사이트 스타터를 다른 프로젝트로 이동하거나 이름을 바꾸는 것이 좋습니다. 이렇게 하면 변경 내용이 보존되며 Tableau가 미리 작성된 통합 문서에 수행하는 주기적 업데이트로 인해 덮어써지지 않게 할 수 있습니다.

자세한 내용은 [관리자 인사이트 스타터 업데이트](#updates)를 참조하십시오.

### 관리자 인사이트 스타터 업데이트

주기적으로 Tableau는 관리자 인사이트 스타터를 업데이트합니다. 업데이트는 자동으로 관리자 인사이트 프로젝트의 관리자 인사이트 스타터 통합 문서에 적용됩니다. 업데이트는 관리자 인사이트 프로젝트에서도 사용할 수 있는 릴리스 정보 통합 문서에 요약되어 있습니다. 업데이트에는 새로운 필드 또는 필드 설명, 새 뷰, 기존 뷰에 대한 업데이트 등이 포함될 수 있습니다.

관리자 인사이트 스타터에 대한 최신 업데이트를 가져오지만 통합 문서에 수행한 변경 내용을 덮어쓰지 않게 하려면 아래 설명된 단계를 따르십시오.

**1단계: 업데이트를 위한 준비**

통합 문서에 수행한 변경 내용을 보존하고 Tableau가 이러한 변경 내용을 덮어쓰지 못하게 하려면 다음 작업 중 하나를 수행하는 것이 좋습니다.

- 통합 문서를 다른 프로젝트로 이동
- 통합 문서 이름 바꾸기

변경 내용을 유지하면서 Tableau의 향상된 최신 통합 문서 기능을 적용하려면 Tableau가 업데이트를 수행할 때마다 이 작업 중 하나를 반복해야 합니다.

**2단계: 업데이트 확인**

Tableau는 업데이트 프로세스의 일환으로 관리자 인사이트 스타터를 다시 만들어 관리자 인사이트 프로젝트에 추가합니다.

통합 문서의 위치를 바꾸거나 이름을 변경한 경우 _새_ "관리자 인사이트 스타터"가 관리자 인사이트 프로젝트에 추가됩니다. 변경 내역에서 통합 문서의 수정한 날짜나 게시 날짜를 통해 새 통합 문서를 확인할 수 있습니다.

**3단계: 변경 내역을 사용하여 변경 실행 취소(선택 사항)**

Tableau가 관리자 인사이트 스타터를 바꾸기 전에 통합 문서의 위치를 이동하거나 이름을 바꾸지 못한 경우 또는 업데이트에 신경 쓰지 못한 경우 변경 내역을 사용하여 변경 내용을 되돌릴 수 있습니다. 변경 내역에 대한 자세한 내용은 Tableau 사용자 도움말에서 [콘텐츠 수정 버전 작업](https://help.tableau.com/current/pro/desktop/ko-kr/qs_revision_history.htm)을 참조하십시오.

**4단계: 최신 관리자 인사이트 스타터에 수동으로 변경 내용 적용 또는 이동**

Tableau가 변경한 통합 문서에 변경 내용을 적용하려면 아래 절차를 따라야 합니다.

1. 관리자 인사이트 스타터 통합 문서의 최신 버전에서 다음 중 하나 또는 둘 모두를 수행할 수 있습니다.
    
    - 기존 버전의 통합 문서에서 수행한 변경 내용을 최신 버전의 통합 문서에서 수동으로 수행합니다.
    - 기존 버전의 통합 문서에서 시트를 내보내고 최신 버전의 통합 문서로 저장합니다. 시트 내보내기에 대한 자세한 내용은 Tableau 사용자 도움말에서 [통합 문서 간에 시트 내보내기 및 가져오기](https://help.tableau.com/current/pro/desktop/ko-kr/copy_b_wkbks.htm#export-and-import-sheets-between-workbooks)를 참조하십시오.
2. Tableau가 관리자 인사이트 스타터에 대해 수행하는 모든 새로운 업데이트가 변경 내용을 덮어쓰지 않도록 최신 통합 문서를 다시 이동하거나 이름을 바꾸십시오.

## 관리자 인사이트 관리를 위한 팁

관리자 인사이트 프로젝트는 사이트의 다른 모든 프로젝트와 마찬가지로 작동하지만 프로젝트를 관리할 때는 다음과 같은 사항에 주의해야 합니다.

- **관리자 인사이트 스타터를 다른 위치로 이동합니다.** 관리자 인사이트 스타터를 업데이트할 계획이라면 1) 통합 문서를 다른 프로젝트로 이동하거나 2) 통합 문서의 이름을 바꾸는 것이 좋습니다. 이러한 작업 중 하나를 수행하면 변경 내용이 보존되며 Tableau가 통합 문서에 자동으로 수행하는 주기적 업데이트로 인해 덮어써지지 않게 할 수 있습니다. 자세한 내용은 [관리자 인사이트 스타터 업데이트](#updates)를 참조하십시오.
- **데이터 원본 이동 시 주의하십시오.** 관리자 인사이트 데이터 원본을 관리자 인사이트 프로젝트 외부로 이동하면 Tableau에서 이러한 데이터 원본을 새로 고칠 수 없습니다. 데이터 원본도 Tableau에 의해 주기적으로 업데이트됩니다. 데이터 원본을 새로 고치고 변경 내용을 보존하려면 TS 이벤트, TS 사용자, 그룹, 사이트 콘텐츠, 비주얼리제이션 로드 시간, 작업 성능, 사용 권한, 구독 및 토큰 데이터 원본을 관리자 인사이트 프로젝트 내에 유지하십시오.
- **사이트 관리자가 아닌 사용자를 포함하여 다른 사용자가 프로젝트의 콘텐츠에 액세스하고 컨텐츠를 만들 수 있도록 지정하십시오.** 예를 들어 사용자가 TS 이벤트, TS 사용자, 그룹, 사이트 콘텐츠, 비주얼리제이션 로드, 권한 시간, 작업 성능, 사용 권한, 구독 및 토큰 데이터 원본을 기반으로 새 뷰를 만들 수 있도록 허용합니다. 프로젝트 사용 권한 변경에 대한 자세한 내용은 [사용 권한 설정](https://help.tableau.com/current/online/ko-kr/permissions.htm#setpermissions)을 참조하십시오.