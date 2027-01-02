---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e1fe49dcd33ae19dd05b266e1aa4d226736a4cb36144c6112e32f5391a5776d
title: 종료 전 Bridge Linux 클라이언트 드레이닝
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9879776b3db1dfec08609f8b910f2f03c4359bf7de08e88d57cd2e19d4e81799
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 종료 전 Bridge Linux 클라이언트 드레이닝

Linux에서 컨테이너 또는 클러스터로 Tableau Bridge를 실행하는 경우 클라이언트를 중지하기 전에 드레이닝 기능을 사용하여 활성 추출 새로 고침을 완료할 수 있습니다.

드레이닝은 선택 사항입니다.Bridge 클라이언트 구성에서 설정할 수 있습니다.드레이닝을 사용하도록 설정한 경우 컨테이너를 정상적으로 중지하면 클라이언트에 현재 게시된 데이터 원본 추출 작업을 완료한 후 설정한 시간 제한까지 종료하도록 지시합니다.강제 중지(예: `docker kill` 또는 `SIGKILL`)는 드레이닝을 수행하지 않습니다.프로세스를 즉시 중지합니다.

드레이닝을 사용하도록 설정한 상태에서 정상 중지 명령을 실행하면 클라이언트는 드레이닝 상태로 전환되며 새 추출 새로 고침 작업의 수락, 큐 대기 또는 예약을 즉시 중지합니다.현재 진행 중이거나 이미 큐에 대기 중인 모든 게시된 데이터 원본 추출 새로 고침은 계속 처리됩니다.실행 중이거나 큐에 대기 중인 모든 새로 고침이 시간 초과 전에 완료되면 Bridge 프로세스가 즉시 종료됩니다.시간 초과에 먼저 도달하면 Bridge는 대기를 중지하고 종료됩니다.해당 시점에 계속 실행 중이던 새로 고침은 완료되지 않으며, 다시 실행할 수 있도록 Tableau Cloud에 실패로 표시됩니다.종료 시 불완전한 새로 고침을 방지하려면 시간 초과를 일반적으로 가장 오래 걸리는 새로 고침보다 길게 설정하십시오.

Bridge 클라이언트 및 풀 관리에 대한 일반적인 정보는 [풀 관리](https://help.tableau.com/current/online/ko-kr/to_bridge_manage.htm)를 참조하십시오.클라이언트 문제의 경우 [Tableau Bridge 클라이언트 문제 해결](https://help.tableau.com/current/online/ko-kr/to_bridge_troubleshoot.htm)을 참조하십시오.

## 필수 요건

Bridge Linux 클라이언트를 드레이닝하려면 다음을 충족해야 합니다.

- 컴퓨터 또는 컨테이너 이미지에서 Bridge Linux 클라이언트를 실행 중이어야 합니다.
- 클라이언트 구성 JSON 파일(`TabBridgeClientConfiguration.txt`, 클라이언트의 Configuration 폴더에 있음)에 대한 쓰기 권한이 있어야 합니다.
- 컨테이너 런타임 또는 오케스트레이터를 통해 컨테이너 또는 포드를 중지해야 합니다(예: `docker stop`, `podman stop` 또는 Kubernetes 포드 삭제나 축소).
- 구성된 드레이닝 시간 초과보다 긴 컨테이너 중지 시간 초과(유예 기간)를 설정해야 합니다.새로 고침이 중단되지 않도록 드레이닝 시간 초과보다 몇 분 더 길게 설정하는 것이 좋습니다.유예 기간이 `drainingTimeOutInSeconds`보다 짧으면 드레이닝이 완료되기 전에 런타임에 컨테이너를 강제 중지하고 실행 중인 모든 새로 고침이 취소됩니다.

## 클라이언트 드레이닝

### 1단계: 드레이닝 사용 및 시간 초과 설정

1. 사용 중인 배포의 Bridge Linux 클라이언트 구성 파일(`TabBridgeClientConfiguration.txt`)을 엽니다.
2. `drainingSettings` 개체를 추가하거나 편집합니다.
    
    - `enableDraining` 값을 `true`로 설정합니다.
    - `drainingTimeOutInSeconds`를 클라이언트가 종료되기 전에 드레이닝에 사용할 수 있는 최대 시간(초)으로 설정합니다.허용되는 값은 60~14400(1분~4시간)입니다.60초 미만의 값은 자동으로 60초로 조정됩니다.14400초(4시간)를 초과하는 값은 자동으로 14400초로 조정됩니다.이 조정이 발생하면 경고가 로그에 기록됩니다.
3. 파일을 저장합니다.
4. Bridge 클라이언트를 다시 시작하거나 다시 배포합니다.

예

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

기능이 구성되지 않은 경우에 사용되는 기본값:

<table class="table--plain"><colgroup><col style="width: 391px;"><col></colgroup><tbody><tr><th style="font-weight: bold;">설정</th><th style="font-weight: bold;">기본값</th></tr><tr><td><code>enableDraining</code></td><td>false(드레이닝 해제)</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1,800(30분)</td></tr></tbody></table>

### 2단계: 클라이언트를 중지하여 드레이닝 시작

Bridge 프로세스가 `SIGTERM` 또는 `SIGINT` 신호를 수신하면 드레이닝이 시작됩니다.`docker stop`, `podman stop` 및 Kubernetes 포드 삭제와 같은 명령은 `SIGTERM`을 자동으로 전송합니다.컨테이너가 아닌 호스트에서 바로 Bridge를 실행하는 경우에는 사용자가 직접 Bridge 프로세스에 `SIGTERM`을 보내 드레이닝을 트리거해야 합니다.

**참고:** `docker kill`, `kill -9` 또는 유예 기간을 `0`으로 설정하는 등의 강제 종료는 `SIGKILL` 신호를 전송합니다.`SIGKILL`은 응용 프로그램에서 처리할 수 없으므로 드레이닝을 건너뛰고 실행 중인 추출 새로 고침을 즉시 취소합니다.

기본 오케스트레이터 유예 기간은 짧으므로 명시적으로 `drainingTimeOutInSeconds`보다 길게 늘려야 합니다.마지막 작업이 완료된 후 정상적으로 종료될 수 있도록 몇 분 늘리는 것이 좋습니다.

- **Docker** 또는 **Podman**: `--time <seconds>` 플래그를 전달합니다(기본값은 10초).
- **Kubernetes**: 포드 사양에서 `terminationGracePeriodSeconds`를 설정합니다(기본값은 30초).

### 3단계: 드레이닝 실행 확인

드레이닝이 성공했는지 확인하려면 다음 방법 중 하나를 사용합니다.

- **클라이언트 로그**: `TabBridgeClientConfiguration.txt` 로그 출력에서 다음 항목을 확인합니다.
    
    - `enableDraining=true; beginning graceful drain`: 드레이닝이 시작되었음을 나타냅니다.`enableDraining=false`가 대신 표시되는 경우 설정이 적용되지 않았으며 Bridge가 드레이닝 없이 즉시 중지된 것입니다.
    - `BridgeDrainMetrics: outcome=natural`: 시간 초과 전에 모든 작업이 완료되고 프로세스가 정상적으로 종료되었음을 나타냅니다.
    - `BridgeDrainMetrics: outcome=wait_elapsed`: 모든 작업이 완료되기 전에 시간 초과에 도달했음을 나타냅니다.해당 시점에 계속 실행 중이던 새로 고침은 완료되지 않았습니다.
    
    또한 구성된 `drainingTimeOutInSeconds`가 허용 범위를 벗어난 경우 자동 시간 초과 조정에 대한 경고가 기록되었는지 확인하십시오.
- **Bridge 상태**: Tableau Cloud에서 작업 페이지 또는 Bridge 추출을 검토하여 클라이언트가 종료되기 전에 진행 중인 작업이 완료되었는지 확인합니다.종료 전에 완료되지 않은 작업은 실패로 표시되며 수동으로 다시 실행할 수 있습니다.

드레이닝 문제를 해결하려면 [드레이닝 문제 해결](https://help.tableau.com/current/online/ko-kr/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues)을 참조하십시오.