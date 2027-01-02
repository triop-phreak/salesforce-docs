---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a9f4391fab372cf5990e748e216c2fe0ed7aa1047f511dbd6182b0bdd21dca3
title: ATR(Authorization to Run) 서비스를 사용하여 Tableau Server 활성화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/atr_service.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/atr_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 713e56d10ea567c2e0979179a3db35af7f2220731535c4ef7705f237c1c8fcbb
description: Activate Tableau Server in any environment using the Authorization-To-Run (ATR) service leases.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# ATR(Authorization to Run) 서비스를 사용하여 Tableau Server 활성화

Server ATR(Authorization to Run) 서비스를 사용하면 라이선스 활성화를 실행하지 않고 온프레미스, 클라우드, 컨테이너 또는 가상 환경에 배포된 Tableau Server를 활성화할 수 있습니다. ATR 서비스는 제품 키 만료 날짜가 도래할 때까지 라이선스를 기기에 연결하는 구성 가능한 기간의 단기 임대(ATR 기간)를 제공하여 활성화를 가능하게 합니다. ATR이 활성화 용량 추적을 처리하므로 기초 하드웨어가 변경된 경우 최대 활성화 오류가 발생하지 않습니다. 이 옵션은 모든 Tableau Server 설치에 대해 권장됩니다.

Tableau Server를 온라인으로 활성화하는 경우(기본값) Tableau Server는 라이선스 부여 목적으로 다양한 인터넷 위치에 연결합니다. 자세한 내용은 [인터넷 통신](https://help.tableau.com/current/server-linux/ko-kr/plan_network.htm)을 참조하십시오.

Tableau Server를 오프라인으로 활성화하는 경우에도 ATR 서비스를 사용하여 활성화할 수는 있지만 ATR 기간이 오프라인 활성화로 작동하는 방식에는 약간의 차이가 있습니다. 자세한 내용은 [오프라인 활성화를 위한 ATR 기간](#ATR2)을 참조하십시오.

서버 라이선스를 단순화하려면 서버 ATR(Authorization to Run) 서비스를 사용하는 것이 좋습니다. 서버 ATR을 사용하지 않기로 선택한 경우 서버 ATR의 동적 관리 기능을 제공하지 않는 레거시 라이선스 기술이 사용됩니다.

선택한 활성화 유형은 이러한 Tableau Server 설치에 영구적으로 적용됩니다. 나중에 이를 변경하려면 Tableau Server를 백업하고 제거한 다음 다시 설치해야 합니다.

## Tableau Server ATR 작동 방식

ATR 서비스를 사용하도록 설정하면, Tableau Server가 정기적으로 Tableau에서 호스팅되는 ATR(Authorization to Run) 서비스에 연결하여 라이선스 및 권한 부여 기간(ATR 기간 또는 임대)을 기반으로 Tableau의 실행이 허가되는지 확인합니다. 이 통신이 성공하는 한 Tableau는 사용자에게 영향을 주지 않고 실행됩니다.

ATR을 사용하도록 설정했지만 Tableau Server가 오프라인으로 활성화되면 Tableau Server는 Tableau 실행 권한이 있는지 확인하기 위해 정기적으로 ATR 서비스에 연결할 수 없습니다. 대신 Tableau Server는 제품 키가 처음 오프라인으로 활성화된 시점부터 ATR 기간을 내부적으로 추적합니다.

### ATR 기간

기본적으로 Tableau Server 인스턴스에는 확인을 위해 ATR 서비스에 성공적으로 연결할 수 있도록 5일의 ATR 임대(기간)가 제공됩니다. 즉, 초기 권한 부여 후 활성화가 만료되기 전까지 Tableau Server를 네트워크 연결 없이 5일간 사용할 수 있었습니다. Tableau Server 및 ATR 서비스 간 권한 부여 확인은 정기적으로 시도되며 확인이 성공할 때마다 ATR 기간이 전체 기간으로 재설정됩니다.

권한 부여 확인 빈도는 다양하며 ATR 기간에 따라 다릅니다.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>ATR 기간</b></td><td><b>권한 부여 확인 빈도</b></td></tr><tr><td>4시간 미만</td><td>15분마다</td></tr><tr><td>24시간 미만</td><td>1시간마다</td></tr><tr><td>7일 미만</td><td>12시간마다</td></tr><tr><td>7일 초과</td><td>24시간마다</td></tr></tbody></table>

예를 들어 ATR 기간이 48시간인 경우 Tableau Server는 12시간마다 ATR 서비스에 연결하여 권한 부여 확인을 완료하고 ATR 기간은 각 권한 부여 확인이 성공한 후 48시간으로 재설정됩니다. 그러면 다음번 권한 부여 확인까지 ATR 기간이 0으로 카운트다운되기 시작합니다. Tableau Server 컴퓨터가 종료되거나 인터넷에 액세스할 수 없는 경우 Tableau Server는 더 이상 ATR 서비스에 연결하지 못합니다. 이런 일이 발생하면 ATR 기간은 48시간으로 재설정되지 않고 0이 될 때까지 카운트다운이 이어집니다. ATR 기간이 0이 되기 전에 Tableau Server가 시작되지 않거나 ATR 서비스와 통신할 수 없는 경우 라이선스가 만료되므로 라이선스를 다시 활성화해야 합니다.

**참고:** Tableau Server는 가능한 한 계속 실행해야 합니다. Tableau Server가 ATR 기간 내에 권한 부여 확인을 성공적으로 완료할 수 없는 경우 ATR 서비스는 라이선스 임대를 회수하므로 라이선스를 다시 활성화해야 합니다.

ATR 기간을 보려면 [tsm licenses atr-configuration get](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMAtr-configuration-get)을 참조하십시오.

## Server ATR 기간 설정 또는 변경

Server ATR(Authorization to Run)을 사용하여 Tableau Server를 활성화하는 경우 ATR 기간을 변경하고 기본값인 432000초(5일)와 다른 설정을 사용할 수 있습니다. 수명이 짧은 테스트 서버 또는 VM(가상 컴퓨터)를 생성하는 경우 ATR 기간을 줄이는 것이 좋을 수 있습니다. 마찬가지로 장기간 유지하려는 서버가 있는 경우에는 ATR 기간을 늘리는 것이 좋습니다.

새 VM을 자주 시작하는 경우 ATR 기간을 줄이면 이전 VM이 사용하던 용량을 회수하여 새 VM에 사용할 수 있습니다. 반면, ATR 기간을 늘리면 갱신 주기는 길어지지만 용량이 자주 회수되지는 않습니다.

ATR 기간을 변경하려면 `tsm licenses atr-configuration set –duration <value_in_seconds>` 명령을 사용합니다. 자세한 내용은 [tsm licenses atr-configuration set](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMAtr-configuration-set)를 참조하십시오.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th><b>ATR 기간(초)</b></th><th><b>최소값</b></th><th><b>최대값</b></th><th><b>기본값</b></th></tr><tr><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>(컨테이너)</td><td>3600(1시간)</td><td>2593000(30일)</td><td>14400(4시간)</td></tr><tr><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>(컨테이너 외)</td><td>3600(1시간)</td><td>7776000(90일)</td><td>432000(5일)</td></tr></tbody></table>

##### Linux 기반 Tableau Server

ATR 기간을 설정하고 활성화 서비스를 수동으로 시작하려면 다음 명령을 실행합니다.

1. 초기 노드에서 터미널 세션을 열고 다음 명령을 사용합니다.
    
    1. `tsm licenses atr-configuration set -–duration <value_in_seconds>`
    2. `tsm pending-changes apply`
    3. `sudo su -l tableau`
    4. `systemctl --user stop activationservice_0`
    5. `systemctl --user start activationservice_0`
2. `tsm status -v` 명령을 사용하여 활성화 서비스가 실행 중인지 확인합니다. Tableau Server 활성화 서비스가 "is running"으로 표시되어야 합니다. 활성화 서비스가 시작되지 않으면 다음 명령을 실행합니다.
    
    `systemctl --user restart activationservice_0`

##### Tableau Server 컨테이너

ATR 기간을 설정하고 활성화 서비스를 수동으로 시작하려면 다음 명령을 실행합니다.

1. 초기 노드에서 터미널 세션을 열고 다음 명령을 사용합니다.
    
    1. `tsm licenses atr-configuration set -–duration <value_in_seconds>`
    2. `tsm pending-changes apply`
    3. `sudo su -l tableau`
    4. `supervisorctl -c /var/opt/tableau/tableau_server/supervisord/supervisord.conf stop activationservice_0`
    5. `supervisorctl -c /var/opt/tableau/tableau_server/supervisord/supervisord.conf start activationservice_0`
2. `tsm status -v` 명령을 사용하여 활성화 서비스가 실행 중인지 확인합니다. Tableau Server 활성화 서비스가 "is running"으로 표시되어야 합니다. 활성화 서비스가 시작되지 않으면 다음 명령을 실행합니다.
    
    `supervisorctl restart activationservice_0`

**참고:** 컨테이너에서 실행되는 Tableau Server의 경우 TTL Start 및 TTL End 값은 Tableau Server에서 사용 중인 현재 리스를 반영합니다. 하루보다 짧은 컨테이너 리스는 매시간 새로 고쳐지지만, 리스를 더 길게 하면 갱신하는 데 최대 24시간이 걸릴 수 있습니다.

## 오프라인 활성화를 위한 ATR 기간

Tableau Server가 오프라인으로 활성화되면 ATR 기간은 제품 키가 오프라인으로 활성화된 날로부터 1년 또는 제품 키 갱신 날짜 중 먼저 도래하는 날짜로 설정됩니다. ATR 기간이 설정된 날짜에 도달하면 제품 키가 비활성화됩니다. 오프라인 환경에서 Tableau는 ATR 서비스와 통신할 수 없으므로 권한 부여 확인은 수행되지 않습니다.

`tsm licenses atr-configuration get` 명령을 사용하여 오프라인 활성화에 대한 ATR 기간을 보는 경우 결과는 예상대로 `0`이 됩니다. 오프라인 활성화에 대한 ATR 기간을 보려면 대신 `ATRDiag -product "Tableau Server"` 명령을 사용하십시오. 자세한 내용은 [ATRDiag.exe 명령줄 참조](https://help.tableau.com/current/server-linux/ko-kr/atrdiag.htm)를 참조하십시오. 결과 출력에서 `TTL End` 날짜는 ATR 기간이 끝나는 날짜입니다.

### 오프라인 환경에서 ATR 기간 업데이트

오프라인 환경에서는 권한 부여 확인이 불가능하므로 위에서 설명한 대로 ATR 기간은 고정된 값으로 설정됩니다. 예기치 않은 서버 다운타임을 방지하려면 설치 시 ATR 기간을 알고 있어야 하며, 만료되기 전에 ATR 기간을 업데이트할 수 있도록 계획해야 합니다. 이 작업을 수행하는 방법은 USL 키가 있는지 또는 USL 이외의 키가 있는지에 따라 달라집니다.

- **USL 키:** USL 키가 있는 경우 [USL 오프라인 라이선스 자격 업데이트](https://help.tableau.com/current/server-linux/ko-kr/license_usl.htm#USL)의 지침을 따르십시오.
- **USL 이외의 키:** USL이 아닌 키를 사용하는 경우 ATR을 사용한 오프라인 활성화는 지원되지 않습니다. 수동 단계를 수행해야 합니다. 자세한 내용은 [Tableau Server 2023.1+: ATR을 통한 오프라인 비활성화를 사용할 수 없음](https://help.salesforce.com/s/articleView?id=001534333&type=1) 기술 자료를 참조하십시오.

## 다른 Tableau Server로 서버 ATR 제품 키 이동

기존 Tableau Server에서 제품 키 사용을 중지하고 Tableau Server의 새 설치에 사용하려면 서버 ATR 제품 키를 이동하면 됩니다. 다음과 같은 경우 제품 키를 이동하려 할 수 있습니다.

- 개발 환경 또는 사전 프로덕션 환경 간 전환
- 업그레이드된 하드웨어로 Tableau Server 이동
- 클라우드 인프라로 Tableau Server 이동
- VM(가상 컴퓨터) 또는 컨테이너와 같은 일시적 Tableau Server 사용

## 다른 Tableau Server에서 재사용할 수 있도록 제품 키 비활성화

### 버전 2021.4 이상에서 제품 키 비활성화

특정 Tableau Server 설치에서 라이선스 용량을 회수하여 다른 설치에 사용하려는 경우 Server ATR을 사용하여 활성화된 제품 키를 제거할 수 있습니다. 제품 키 재확보에 대한 자세한 내용은 [제품 키 비활성화](https://help.tableau.com/current/server-linux/ko-kr/license_deactivate.htm)를 참조하십시오.

### 버전 2021.3 이하에서 제품 키 비활성화

ATR 서비스를 사용하여 Tableau Server 라이선스를 활성화하는 경우 라이선스를 수동으로 비활성화할 수 없습니다. 라이선스당 하나의 프로덕션 설치와 두 개의 비프로덕션 설치를 이용할 수 있습니다. 라이선스에 미사용 활성화가 있는 경우 다른 Tableau Server에서 동일한 라이선스를 활성화할 수 있습니다. 활성화를 소진한 경우 다음 단계를 수행하면 ATR 임대가 만료된 후에도 라이선스를 활성화할 수 있습니다.

1. 기존 Tableau Server에서 임대된 활성화의 새로 고침을 사용하지 않도록 설정합니다. 다음 방법 중 하나를 사용하여 이를 수행할 수 있습니다.
    
    - 기존 Tableau Server를 종료합니다.
    - 기존 Tableau Server를 제거합니다.
    - 이더넷 케이블을 뽑거나 WiFi 연결을 해제하여 인터넷에서 기존 Tableau Server의 연결을 끊습니다.
2. ATR 임대가 만료된 후 다른 Tableau Server에서 라이선스를 다시 사용할 수 있습니다.
3. 새 컴퓨터에 Tableau Server를 설치합니다.
    
    메시지가 표시되면 동일한 라이선스를 사용하여 Tableau Server를 활성화합니다.