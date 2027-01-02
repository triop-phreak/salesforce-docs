---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77fd1e5a87b524858f9203feed308378711725b50812c87842ac9c1aa74d15d5
title: Helm 차트 참조
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server-helm-ref.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server-helm-ref.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af9f0745c448c700faf2aafa69fd37075937604e7b7914e46151567dd8e78a1b
description: "중요: 이 설명서에서는 Helm 및 Helm 차트에 대한 지식이 있다고 가정하며 상세한 설명적 예를 제공하지 않습니다"
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server Helm 차트 - 참조

**중요**: 이 설명서에서는 Helm 및 Helm 차트에 대한 지식이 있다고 가정하며 상세한 설명적 예를 제공하지 않습니다. 설명서는 Tableau Server와 Helm 및 Helm 차트에 익숙한 고객을 대상으로 작성되었습니다.

## 소개

이 항목에서는 Helm 차트를 사용하여 Kubernetes에 Tableau Server를 배포하기 위한 참조 정보를 제공합니다.

### 값 속성 표

아래 표에는 `values.yaml`의 모든 리프 속성이 나열되어 있습니다.

- **값**: 마침표로 구분된 키 경로
- **선택 사항**: 차트 렌더링에서 속성을 생략할 수 있는지 여부
- **예상 값**: 유효한 유형 또는 허용되는 값
- 범위: 해당하는 경우 숫자 또는 시맨틱 범위

| 값 | 기본값 | 설명 | 선택 사항 | 예상 값 | 범위 |
| --- | --- | --- | --- | --- | --- |
| deploymentMode | single | 배포 패턴 선택기 | true | `single` 또는 `multinode` | 해당 없음 |
| image.repository | "" | Tableau 이미지 리포지토리 | false | 컨테이너 이미지 리포지토리 문자열 | 비어 있지 않은 문자열 |
| image.tag | "" | Tableau 이미지 태그 | false | 이미지 태그 문자열 | 비어 있지 않은 문자열 |
| image.pullPolicy | IfNotPresent | 이미지 가져오기 정책 | true | `Always,IfNotPresent,Never` | 해당 없음 |
| image.pullSecrets | \[\] | 이미지 가져오기 암호 참조 | true | 암호 이름으로 구성된 문자열 배열 | 해당 없음 |
| serviceAccount.create | true | 전용 ServiceAccount 만들기 | true | 부울 | 해당 없음 |
| serviceAccount.name | "" | ServiceAccount 이름 재정의 | true | 문자열 | DNS 레이블 |
| serviceAccount.annotations | {} | ServiceAccount 주석 | true | 맵\[문자열\]문자열 | 해당 없음 |
| securityContext.runAsUser | 999 | 컨테이너 UID | true | 정수 | \>=0 |
| securityContext.runAsGroup | 998 | 컨테이너 GID | true | 정수 | \>=0 |
| podSecurityContext.runAsUser | 999 | 포드 수준 UID | true | 정수 | \>=0 |
| podSecurityContext.runAsGroup | 998 | 포드 수준 GID | true | 정수 | \>=0 |
| podSecurityContext.fsGroup | 998 | 공유 볼륨 FS 그룹 | true | 정수 | \>=0 |
| podSecurityContext.fsGroupChangePolicy | OnRootMismatch | FS 그룹 소유권 정책 | true | `OnRootMismatch` 또는 `Always` | 해당 없음 |
| primary.replicaCount | 1 | 주 StatefulSet 복제본 | true | 정수 | \>=1 |
| primary.hostname | primary | 주 호스트 이름 힌트 | true | 문자열 | 비어 있지 않음 |
| primary.resources.limits.cpu | "16" | 주 CPU 제한 | true | Kubernetes CPU 수량 | \>0 |
| primary.resources.limits.memory | "64Gi" | 주 메모리 제한 | true | Kubernetes 메모리 수량 | \>0 |
| primary.resources.requests.cpu | "8" | 주 CPU 요청 | true | Kubernetes CPU 수량 | \>0 |
| primary.resources.requests.memory | "32Gi" | 주 메모리 요청 | true | Kubernetes 메모리 수량 | \>0 |
| primary.nodeSelector | {} | 주 노드 선택기 | true | 맵\[문자열\]문자열 | 해당 없음 |
| primary.tolerations | \[\] | 주 용인 | true | 용인 개체로 구성된 배열 | 해당 없음 |
| primary.affinity | {} | 주 선호도 규칙 | true | 선호도 개체 | 해당 없음 |
| worker.replicaCount | 1 | 작업자 StatefulSet 복제본 | true | 정수 | \>=0 |
| worker.hostname | worker | 작업자 호스트 이름 힌트 | true | 문자열 | 비어 있지 않음 |
| worker.resources.limits.cpu | "16" | 작업자 CPU 제한 | true | Kubernetes CPU 수량 | \>0 |
| worker.resources.limits.memory | "64Gi" | 작업자 메모리 제한 | true | Kubernetes 메모리 수량 | \>0 |
| worker.resources.requests.cpu | "8" | 작업자 CPU 요청 | true | Kubernetes CPU 수량 | \>0 |
| worker.resources.requests.memory | "32Gi" | 작업자 메모리 요청 | true | Kubernetes 메모리 수량 | \>0 |
| worker.nodeSelector | {} | 작업자 노드 선택기 | true | 맵\[문자열\]문자열 | 해당 없음 |
| worker.tolerations | \[\] | 작업자 용인 | true | 용인 개체로 구성된 배열 | 해당 없음 |
| worker.affinity | {} | 작업자 선호도 규칙 | true | 선호도 개체 | 해당 없음 |
| worker.healthChecks.enabled | false | 작업자 프로브 사용 | true | 부울 | 해당 없음 |
| env.ACCEPTEULA | "1" | Tableau EULA 동의 | true | "`1`" 또는 "`0`" | 해당 없음 |
| env.LICENSE\_KEY | "" | env를 통한 라이선스 키 | true | 문자열 | 사용되는 경우 비어 있지 않음 |
| env.TABLEAU\_HOSTNAME | "" | 명시적 Tableau 호스트 이름 | true | 문자열 | DNS 이름/FQDN |
| env.TSM\_ONLY | "0" | TSM 전용 모드 실행 | true | "`1`" 또는 "`0`" | 해당 없음 |
| env.TSM\_REMOTE\_UID | "" | TSM 원격 UID | true | 숫자 문자열 | \>=0 |
| env.TSM\_REMOTE\_USERNAME | "" | TSM 원격 사용자 이름 | true | 문자열 | 해당 없음 |
| env.TSM\_REMOTE\_PASSWORD | "" | env를 통한 TSM 원격 비밀번호 | true | 문자열 | 사용되는 경우 비어 있지 않음 |
| env.TABLEAU\_USERNAME | "" | env를 통한 Tableau 관리자 사용자 이름 | true | 문자열 | 사용되는 경우 비어 있지 않음 |
| env.TABLEAU\_PASSWORD | "" | env를 통한 Tableau 관리자 비밀번호 | true | 문자열 | 사용되는 경우 비어 있지 않음 |
| env.ALWAYS\_WRITE\_BOOTSTRAP\_FILE | "0" | 주에서 부트스트랩 파일 쓰기 | true | "`1`" 또는 "`0`" | 해당 없음 |
| env.BOOTSTRAP\_INSTALL | "0" | 작업자 부트스트랩 설치 모드 | true | "`1`" 또는 "`0`" | 해당 없음 |
| env.WAIT\_FOR\_BOOTSTRAP\_FILE | "0" | 작업자 부트스트랩 설치 모드 | true | "`1`" 또는 "`0`" | 해당 없음 |
| env.HTTP\_PROXY | "" | 부트스트랩 파일 대기 | true | URL 문자열 | 해당 없음 |
| env.HTTPS\_PROXY | "" | HTTPS 프록시 URL | true | URL 문자열 | 해당 없음 |
| env.NO\_PROXY | "" | HTTPS 프록시 URL | true | 쉼표로 구분된 호스트/CIDR | 해당 없음 |
| env.PORT\_RANGE\_MIN | 8600 | 동적 포트 범위 최소값 | true | 숫자 문자열 | 1~65535 |
| env.PORT\_RANGE\_MAX | 9000 | 동적 포트 범위 최대값 | true | 숫자 문자열 | 1~65535, 최소값 이상 |
| env.COORDINATION\_SERVICE\_CLIENT\_PORT | "" | ZK 클라이언트 포트 재정의 | true | 숫자 문자열 | 1~65535 |
| env.COORDINATION\_SERVICE\_PEER\_PORT | "" | ZK 피어 포트 재정의 | true | 숫자 문자열 | 1~65535 |
| env.LICENSE\_SERVICE\_VENDOR\_DAEMON\_PORT | "" | ZK 리더 포트 재정의 | true | 숫자 문자열 | 1~65535 |
| env.COORDINATION\_SERVICE\_LEADER\_PORT | "" | 라이선스 데몬 포트 재정의 | true | 숫자 문자열 | 1~65535 |
| env.AGENT\_FILE\_TRANSFER\_PORT | "" | 에이전트 파일 전송 포트 재정의 | true | 숫자 문자열 | 1~65535 |
| env.CONTROLLER\_PORT | "" | 컨트롤러 포트 재정의 | true | 숫자 문자열 | 1~65535 |
| persistence.enabled | true | 데이터 PVC 사용 | true | 부울 | 해당 없음 |
| persistence.storageClass | "" | 데이터 PVC 저장소 클래스 | true | 문자열 | 기존 StorageClass |
| persistence.accessMode | ReadWriteOnce | 데이터 PVC 액세스 모드 | true | `ReadWriteOnce,ReadOnlyMany,ReadWriteMany` | 해당 없음 |
| persistence.size | 100Gi | 데이터 PVC 크기 | true | Kubernetes 수량 | \>0 |
| persistence.bootstrap.enabled | true | 부트스트랩 PVC 사용(다중 노드) | true | 부울 | 해당 없음 |
| persistence.bootstrap.storageClass | "" | 부트스트랩 PVC 저장소 클래스 | true | 문자열 | 기존 StorageClass |
| persistence.bootstrap.accessMode | ReadWriteMany | 부트스트랩 PVC 액세스 모드 | true | 일반적으로 `ReadWriteMany` | 해당 없음 |
| persistence.bootstrap.size | 1Gi | 부트스트랩 PVC 크기 | true | Kubernetes 수량 | \>0 |
| persistence.bootstrap.createPV | false | 차트에서 정적 PV를 만들도록 허용 | true | 부울 | 해당 없음 |
| persistence.bootstrap.volumeName | "" | 명시적 부트스트랩 PV 이름 바인딩 | true | 문자열 | 기존 PV 이름 |
| persistence.bootstrap.pv.name | "" | `createPV=true`인 경우 PV 이름 | true | 문자열 | DNS-1123 |
| persistence.bootstrap.pv.capacity | 1Gi | PV 용량 | true | Kubernetes 수량 | \>0 |
| persistence.bootstrap.pv.reclaimPolicy | Retain | PV 회수 정책 | true | `Retain,Delete,Recycle` | 해당 없음 |
| persistence.bootstrap.pv.volumeMode | 파일 시스템 | PV 볼륨 모드 | true | `Filesystem` 또는 `Block` | 해당 없음 |
| persistence.bootstrap.pv.csi.driver | efs.csi.aws.com | 부트스트랩 PV용 CSI 드라이버 | true | CSI 드라이버 이름 | 해당 없음 |
| persistence.bootstrap.pv.csi.volumeHandle | "" | EFS/FileSystem 핸들 | true | 공급자 관련 ID | `createPV=true`인 경우 비어 있지 않음 |
| persistence.bootstrap.pv.csi.volumeAttributes | {} | CSI 볼륨 특성 맵 | true | 맵\[문자열\]문자열 | 해당 없음 |
| persistence.bootstrap.permissionsFix.enabled | false | 부트스트랩 사용 권한 초기화 사용 | true | 부울 | 해당 없음 |
| persistence.bootstrap.permissionsFix.image | busybox:1.36 | 사용 권한 수정 이미지 | true | 유효한 이미지 참조 | 해당 없음 |
| persistence.bootstrap.permissionsFix.runAsUser | 0 | 사용 권한 수정 초기화의 UID | true | 정수 | \>=0 |
| persistence.bootstrap.permissionsFix.fsOwner | 999 | 부트스트랩 디렉터리의 소유권 변경 UID | true | 정수 | \>=0 |
| persistence.bootstrap.permissionsFix.fsGroup | 998 | 부트스트랩 디렉터리의 소유권 변경 GID | true | 정수 | \>=0 |
| persistence.bootstrap.permissionsFix.dirMode | "2775" | 부트스트랩 디렉터리의 모드 변경 모드 | true | 문자열 8진수 모드 | 0000~7777 |
| config.configJson | JSON 블록 | Tableau `config.json` 콘텐츠 | true | 유효한 JSON 문자열 | 해당 없음 |
| config.regInfoJson | JSON 블록 | Tableau 등록 JSON | true | 유효한 JSON 문자열 | 해당 없음 |
| config.tabsvcYml | YAML 블록 | Tableau `tabsvc.yml` 콘텐츠 | true | 유효한 YAML 문자열 | 해당 없음 |
|   |   | 차트 암호를 통한 라이선스 키 | true | 문자열 | 사용되는 경우 비어 있지 않음 |
| secrets.tsmRemotePassword | "" | 암호를 통한 TSM 원격 비밀번호 | true | 문자열 | 사용되는 경우 비어 있지 않음 |
| secrets.tableauUsername | "" | 암호를 통한 Tableau 관리자 사용자 이름 | true | 문자열 | 사용되는 경우 비어 있지 않음 |
| secrets.tableauPassword | "" | 암호를 통한 Tableau 관리자 비밀번호 | true | 문자열 | 사용되는 경우 비어 있지 않음 |
| service.primary.type | ClusterIP | 주 서비스 유형 | true | `ClusterIP,NodePort,LoadBalancer` | 해당 없음 |
| service.primary.ports.http | 80 | 주 HTTP 포트 | true | 정수 | 1~65535 |
| service.primary.ports.gateway | 8080 | 주 게이트웨이 포트 | true | 정수 | 1~65535 |
| service.primary.ports.ssl | 8443 | 주 SSL 포트 | true | 정수 | 1~65535 |
| service.primary.ports.tsm | 8850 | 주 TSM 포트 | true | 정수 | 1~65535 |
| service.primary.ports.dynamic.start | 8600 | 동적 포트 시작값 | true | 정수 | 1~65535 |
| service.primary.ports.dynamic.end | 9000 | 동적 포트 끝값 | true | 정수 | 1~65535, 시작값 이상 |
| service.primary.annotations | {} | 주 서비스 주석 | true | 맵\[문자열\]문자열 | 해당 없음 |
| service.worker.ports.http | ClusterIP | 작업자 서비스 유형 | true | `ClusterIP,NodePort,LoadBalancer` | 해당 없음 |
| service.worker.ports.http | 80 | 작업자 HTTP 포트 | true | 정수 | 1~65535 |
| service.worker.ports.gateway | 8080 | 작업자 게이트웨이 포트 | true | 정수 | 1~65535 |
| service.worker.ports.ssl | 8443 | 작업자 SSL 포트 | true | 정수 | 1~65535 |
| service.worker.ports.tsm | 8850 | 작업자 TSM 포트 | true | 정수 | 1~65535 |
| service.worker.ports.dynamic.start | 8600 | 작업자 동적 시작값 | true | 정수 | 1~65535 |
| service.worker.ports.dynamic.end | 9000 | 작업자 동적 끝값 | true | 정수 | 1~65535, 시작값 이상 |
| service.worker.annotations | {} | 작업자 서비스 주석 | true | 맵\[문자열\]문자열 | 해당 없음 |
| ingress.enabled | false | Ingress 사용 | true | 부울 | 해당 없음 |
| ingress.className | "" | Ingress 클래스 이름 | true | 문자열 | 기존 클래스 |
| ingress.annotations | {} | Ingress 주석 | true | 맵\[문자열\]문자열 | 해당 없음 |
| ingress.hosts | \[{host: tableau.example.com, paths:\[...\]}\] | Ingress 호스트/경로 구성 | true | 호스트/경로 개체로 구성된 배열 | 해당 없음 |
| ingress.tls | \[\] | Ingress TLS 항목 | true | TLS 개체로 구성된 배열 | 해당 없음 |
| healthChecks.startup.enabled | true | 시작 프로브 사용 | true | 부울 | 해당 없음 |
| healthChecks.startup.initialDelaySeconds | 300 | 시작 프로브 지연 | true | 정수 | \>=0 |
| healthChecks.startup.periodSeconds | 15 | 시작 프로브 기간 | true | 정수 | \>=1 |
| healthChecks.startup.timeoutSeconds | 30 | 시작 프로브 시간 초과 | true | 정수 | \>=1 |
| healthChecks.startup.failureThreshold | 200 | 시작 실패 임계값 | true | 정수 | \>=1 |
| healthChecks.liveness.enabled | true | 실행 상태 프로브 사용 | true | 부울 | 해당 없음 |
| healthChecks.liveness.initialDelaySeconds | 300 | 실행 상태 프로브 지연 | true | 정수 | \>=0 |
| healthChecks.liveness.periodSeconds | 30 | 실행 상태 프로브 기간 | true | 정수 | \>=1 |
| healthChecks.liveness.timeoutSeconds | 10 | 실행 상태 프로브 시간 초과 | true | 정수 | \>=1 |
| healthChecks.liveness.successThreshold | 1 | 실행 상태 성공 임계값 | true | 정수 | \>=1 |
| healthChecks.liveness.failureThreshold | 3 | 실행 상태 실패 임계값 | true | 정수 | \>=1 |
| healthChecks.readiness.enabled | true | 준비 상태 프로브 사용 | true | 부울 | 해당 없음 |
| healthChecks.readiness.initialDelaySeconds | 300 | 준비 상태 프로브 지연 | true | 정수 | \>=0 |
| healthChecks.readiness.periodSeconds | 10 | 준비 상태 프로브 기간 | true | 정수 | \>=1 |
| healthChecks.readiness.timeoutSeconds | 5 | 준비 상태 프로브 시간 초과 | true | 정수 | \>=1 |
| healthChecks.readiness.successThreshold | 1 | 준비 상태 성공 임계값 | true | 정수 | \>=1 |
| healthChecks.readiness.failureThreshold | 3 | 준비 상태 실패 임계값 | true | 정수 | \>=1 |
| podDisruptionBudget.enabled | false | PodDisruptionBudget 사용 | true | 부울 | 해당 없음 |
| podDisruptionBudget.minAvailable | 1 | 사용 가능한 최소 포드 | true | 정수 또는 퍼센트 문자열 | \>=0 |
| labels | {} | 추가 공통 레이블 | true | 맵\[문자열\]문자열 | 해당 없음 |
| annotations | {} | 추가 공통 주석 | true | 맵\[문자열\]문자열 | 해당 없음 |
| podLabels | {} | 추가 포드 레이블 | true | 맵\[문자열\]문자열 | 해당 없음 |
| podAnnotations | {} | 추가 포드 주석 | true | 맵\[문자열\]문자열 | 해당 없음 |
| hooks.autoApplyWorkerTopology.enabled | false | 설치/업그레이드 후 토폴로지 후크 사용 | true | 부울 | 해당 없음 |
| hooks.autoApplyWorkerTopology.kubectlImage | bitnami/kubectl:latest | 후크 작업 kubectl 이미지 | true | 유효한 이미지 참조 | 해당 없음 |
| hooks.autoApplyWorkerTopology.timeoutSeconds | 3600 | 작업자를 기다리는 동안 후크 시간 초과 | true | 60 이상의 정수 | \>=60 |

## 추가 리소스

- [Tableau Server Helm 차트 - 개요](https://help.tableau.com/current/server-linux/ko-kr/server-in-container_helm-chart.htm)
- [Tableau Server Helm 차트 - 필수 요건](https://help.tableau.com/current/server-linux/ko-kr/server-helm-prerequisites.htm)
- [Tableau Server Helm 차트 - 배포](https://help.tableau.com/current/server-linux/ko-kr/server-helm-deploy.htm)
- [Tableau Server Helm 차트 - 예제](https://help.tableau.com/current/server-linux/ko-kr/server-helm-examples.htm)
- [Tableau Server Helm 차트 - 문제 해결](https://help.tableau.com/current/server-linux/ko-kr/server-helm-troubleshooting.htm)
- [Tableau Server 설명서](https://help.tableau.com/current/server-linux/ko-kr/)