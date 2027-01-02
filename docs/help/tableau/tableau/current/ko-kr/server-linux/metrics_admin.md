---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90c5ad9b44adef63a90204450ce5d56bdc77e00292c69ae692e53e75ccac8365
title: 메트릭에 대한 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/metrics_admin.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/metrics_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 027d63a54b6946dd45e38ba9adbed8ec90ee38fa5699c2b5165af5101233a551
description: Set up your site for the retired legacy metrics feature.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 메트릭에 대한 설정

**레거시 메트릭 기능의 사용 중지**

Tableau의 레거시 메트릭 기능은 Tableau Cloud 2024년 2월 및 Tableau Server 버전 2024.2에서 사용 중지되었습니다. 2023년 10월에 Tableau는 Tableau Cloud 및 Tableau Server 버전 2023.3에서 레거시 메트릭을 내장하는 기능을 사용 중지했습니다. 대신 Tableau Pulse에서 메트릭을 추적하고 데이터에 대해 질문할 수 있는 향상된 환경을 개발했습니다. 자세한 내용은 [Tableau Pulse에서 메트릭 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm)를 참조하여 새로운 환경에 대해 배우고, [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)을 참조하여 사용 중지된 기능을 확인하십시오.

메트릭은 매출 합계와 같은 측정값 집계의 값을 추적하는 Tableau 콘텐츠 유형입니다. 메트릭은 빈번하게 새로 고쳐지고 쉽게 식별할 수 있는 형식으로 현재 값을 표시하기 때문에 데이터를 모니터링하는 데 유용합니다. 사용자가 메트릭을 사용하는 방법에 대해 자세히 알아보려면 [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/server-linux/ko-kr/metrics_create.htm)을 참조하십시오.

Tableau Server 관리자에게는 메트릭을 새로 고치는 빈도와 새로 고침 실패를 처리하는 방법을 제어하는 기능이 있습니다. 또한 사용자가 메트릭을 만들 수 있게 하거나 특정 사이트 또는 전체 서버에서 메트릭을 사용하지 않도록 설정할 수 있습니다.

## 사용자가 메트릭을 만들 수 있는지 확인

사이트에서 메트릭을 사용하도록 설정하면 Creator 또는 Explorer(게시 가능) 사이트 역할이 있는 모든 사용자는 올바른 사용 권한이 있는 경우 메트릭을 만들 수 있습니다.

메트릭은 Tableau 사이트의 기존 뷰에서 만들어집니다. 사용자가 뷰에서 메트릭을 만들 수 있는지 확인하려면 다음을 확인하십시오.

- 사용자에게 뷰가 속하는 통합 문서에 대한 메트릭 만들기/새로 고침 사용 권한 기능이 있습니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm)을 참조하십시오.
- 데이터 원본의 암호가 내장되어 있습니다(필요한 경우). 자세한 내용은 [Tableau Server에서 연결 편집](https://help.tableau.com/current/server-linux/ko-kr/connections_modify.htm)을 참조하십시오.

## 사이트의 메트릭 사용 안 함

메트릭은 기본적으로 모든 사이트에서 사용됩니다. 개별 사이트 기반으로 메트릭을 사용하지 않도록 설정할 수 있습니다.

1. 메트릭을 사용하지 않도록 설정하려는 사이트의 탐색 패널에서 설정을 클릭합니다.
2. 메트릭 콘텐츠 유형에서 메트릭 사용을 선택 취소합니다.
3. 저장을 클릭합니다.

메트릭 콘텐츠 유형을 사용하지 않도록 설정하면 사이트에 더 이상 메트릭이 나타나지 않습니다. 모든 기존 메트릭에 대한 데이터는 유지되지만 이러한 메트릭이 더 이상 새로 고쳐지지 않습니다. 메트릭을 다시 사용하도록 설정하면 이러한 메트릭이 다시 나타나고 새로 고침이 재개됩니다.

메트릭 만들기/새로 고침 사용 권한 기능을 거부하여 특정 통합 문서에서 메트릭을 사용하지 않도록 설정할 수도 있습니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm)을 참조하십시오.

## 서버의 메트릭 사용 안 함

특정 사이트에 대한 메트릭을 사용하지 않도록 설정하는 것 외에도 서버 전체에 대해 메트릭을 사용하지 않도록 설정할 수 있습니다. 서버 수준에서 사용하지 않도록 설정하면 사이트에서 메트릭이 새로 고쳐지거나 표시되지 않고 메트릭 프로세스가 실행되지 않으며 메트릭에 대한 사이트 설정을 사용할 수 없습니다. 기존 메트릭 데이터가 보존되므로 메트릭을 다시 사용하도록 설정하면 해당 메트릭이 복원됩니다.

메트릭은 기본적으로 사용하도록 설정됩니다. 메트릭을 사용하지 않도록 설정하려면 [tsm configuration set](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#metrics-enable) 옵션 `metricsservices.enabled`를 사용합니다.

## 메트릭 새로 고침 빈도 구성

메트릭을 새로 고치면 연결된 뷰(메트릭이 만들어진 뷰)를 통해 새로운 데이터를 확인합니다. 서버 성능이 저하될 경우 새로 고침 간격을 늘리거나 사용자에게 최신 데이터가 필요한 경우 새로 고침 간격을 줄일 수 있습니다.

라이브 데이터에 기반하는 메트릭은 기본적으로 60분에 한 번씩 새로 고쳐집니다. 라이브 데이터의 새로 고침 간격을 조정하려면 [tsm configuration set](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#metrics-interval) 옵션 `metricsservices.checkIntervalInMinutes`를 사용합니다. 이 설정은 서버 전체 설정입니다.

추출 기반 데이터에 의존하는 메트릭은 추출이 새로 고쳐질 때 새로 고쳐집니다. 이러한 메트릭 새로 고침의 빈도를 제어하려면 추출 새로 고침 빈도를 변경하십시오. 자세한 내용은 [추출 새로 고침 일정](https://help.tableau.com/current/server-linux/ko-kr/publish.htm)을 참조하십시오.

## 메트릭 새로 고침에 대한 실패 알림 구성

메트릭이 새로 고쳐야 하는 데이터에 연결할 수 없는 경우 새로 고침이 실패합니다. 메트릭 새로 고침이 연속으로 10번 실패하면 메트릭 소유자가 이메일 알림을 받습니다.

경고 이메일을 보내기 전에 허용되는 연속 실패의 횟수를 조정하려면 [tsm configuration set](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#metrics-warn) 옵션 `metricsservices.failureCountToWarnUser`를 사용하십시오. 이 설정은 서버 전체 설정입니다.

## 메트릭 새로 고침이 일시 중단되는 시점 구성

메트릭 새로 고침이 연속으로 175번 실패하면 새로 고침이 일시 중단됩니다. 메트릭 새로 고침이 일시 중단되면 수동으로 새로 고침을 재개할 때까지 서버가 더 이상 새 데이터를 확인하지 않습니다.

새로 고침을 일시 중단하기 전에 허용되는 연속 실패의 횟수를 조정하려면 [tsm configuration set](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#metrics-suspend) 옵션 `metricsservices.maxFailedRefreshAttempts`를 사용하십시오. 이 설정은 서버 전체 설정입니다.

## 메트릭 관리

메트릭은 뷰에서 만들어지지만 알림이나 구독과 같이 뷰에 연결되지는 않습니다. 즉, 통합 문서를 관리하는 방식과 유사하게 메트릭을 관리할 수 있습니다. 예를 들어 메트릭의 이름을 바꾸고, 이동하고, 태그를 지정하고, 삭제하고, 사용 권한을 설정할 수 있습니다.

프로젝트 계층 구조를 탐색하거나 다음 경로를 통해 관리할 메트릭을 찾습니다.

- 사이트의 모든 메트릭을 보려면 탐색 섹션으로 이동한 다음 모든 메트릭을 선택합니다.
- 통합 문서의 뷰에서 만들어진 메트릭을 보려면 통합 문서로 이동한 다음 연결된 메트릭 탭을 선택합니다.
- 단일 뷰에서 만들어진 메트릭을 보려면 뷰를 연 다음 툴바에서 보기 > 메트릭을 선택합니다.

## 실패/일시 중단된 메트릭 새로 고침 해결

다음 중 하나 이상의 이유로 인해 메트릭 새로 고침이 실패할 수 있습니다.

- 연결된 뷰가 삭제되거나 수정되었습니다.
- 연결된 뷰의 사용 권한이 변경되었습니다.
- 데이터 원본의 암호가 더 이상 내장되어 있지 않거나 더 이상 유효하지 않습니다.
- 메트릭 소유자에게 메트릭을 새로 고치는 데 필요한 사이트 역할이 없습니다. Creator 또는 Explorer(게시 가능)의 사이트 역할이 필요합니다.
- 자동적으로 해결되는 일시적 연결 문제가 있었습니다.

**참고:** 소유자에게 메트릭 새로 고침에 필요한 사이트 역할이 없기 때문에 메트릭 새로 고침이 일시 중단된 경우 소유자를 변경하지 않는 한 새로 고침을 다시 시작할 수 없습니다.

메트릭 새로 고침이 실패하는 이유와 이러한 실패를 해결하기 위해 사용자가 할 수 있는 작업에 대한 자세한 내용은 [실패한 새로 고침 수정](https://help.tableau.com/current/server-linux/ko-kr/metrics_create.htm#fix-failing-refreshes)을 참조하십시오.

연결된 뷰가 새로 고침이 실패하도록 수정되었지만 뷰를 여전히 사용할 수 있는 경우 사용자에게 메트릭을 덮어쓰게 하십시오. 사용자는 동일한 프로젝트에서 기존 메트릭과 이름이 같은 메트릭을 만들어 메트릭을 덮어쓸 수 있습니다.

### 일시 중단된 새로 고침 다시 시작

데이터 원본에 올바른 암호를 내장하는 등, 실패 원인을 해결한 경우 메트릭 새로 고침을 다시 시작할 수 있습니다.

1. 영향을 받는 메트릭을 찾습니다. 새로 고침이 일시 중단된 메트릭은 그리드 및 목록 뷰에 마지막 새로 고침 시간 대신 새로 고침 일시 중단됨 텍스트를 표시합니다.
2. 경고 메시지에서 새로 고침 다시 시작을 클릭합니다.

Tableau가 새로 고침을 시도합니다. 이 시도가 성공하면 확인을 받게 되고 일정에 따라 새로 고침이 다시 시작됩니다. 시도가 성공하지 못하면 새로 고침이 일시 중단된 상태로 유지됩니다. 관리자 또는 메트릭 소유자는 메트릭을 삭제 또는 덮어쓰거나 참조 기록 데이터로 유지할 수 있습니다.

## 관리 뷰로 메트릭 활동 모니터링

Tableau Server의 관리 뷰를 사용하여 메트릭 새로 고침을 모니터링하고 어떤 사용자가 메트릭을 만들고 보는지 확인할 수 있습니다.

1. 모니터링할 사이트로 이동하거나 사이트 선택기에서 모든 사이트를 선택하여 서버 쪽 활동을 모니터링합니다.
2. 탐색 패널에서 사이트 상태 또는 서버 상태를 클릭합니다.
3. 검사할 대시보드를 선택합니다.
    - 메트릭 새로 고침 활동을 모니터링하려면 [비추출용 백그라운드 작업](https://help.tableau.com/current/server-linux/ko-kr/adminview_backgrnd_nonextract.htm) 대시보드를 엽니다.
        
        업데이트할 메트릭 찾기 또는 뷰의 모든 메트릭 업데이트 작업을 필터링합니다.
    - 어떤 사용자가 메트릭을 만드는지 확인하려면 [모든 사용자의 동작](https://help.tableau.com/current/server-linux/ko-kr/adminview_users_all.htm) 또는 [특정 사용자의 동작](https://help.tableau.com/current/server-linux/ko-kr/adminview_user.htm) 대시보드를 엽니다.
        
        메트릭 만들기 동작을 필터링합니다.
    - 메트릭이 관련된 최근 작업을 보려면 [최근 사용자의 동작](https://help.tableau.com/current/server-linux/ko-kr/adminview_users_recent.htm) 대시보드를 엽니다.
        
        최근에 수행한 작업 아래에서 동작 목록을 살펴봅니다.