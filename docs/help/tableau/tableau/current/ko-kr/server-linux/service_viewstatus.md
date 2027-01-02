---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de121facdf80d76eaabef2ccb096bcd3388a06557292925a771b534f04f7927b
title: 서버 프로세스 상태 보기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/service_viewstatus.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9038a11490b0f40d5450a2dc4d367c805972be7548d6c5440cb04d80f062501b
description: View Tableau Server process status using TSM CLI or web UI.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 프로세스 상태 보기

TSM CLI 명령을 실행하거나 Tableau Server의 TSM 웹 UI 또는 관리 페이지에 액세스하여 서버 프로세스 상태를 볼 수 있습니다.

## TSM CLI로 프로세스 상태 보기

다음 명령을 실행합니다.

`tsm status -v`

이 명령은 인스턴스에 구성된 모든 프로세스와 해당 상태를 출력합니다.

## 웹 UI에서 프로세스 상태 보기

Tableau Server 또는 TSM(Tableau 서비스 관리자)에는 관리자가 Tableau 프로세스의 상태를 확인할 수 있는 두 위치가 있습니다. 사용자 계정과 서버가 설정된 방식에 따라 이 두 위치 중 하나 또는 둘 모두에 액세스할 수 있습니다. 표시되는 대부분의 프로세스 상태 정보는 두 상태 페이지에서 중복됩니다. 이 섹션에서는 각 페이지에 대해 설명하며 각 페이지의 고유한 정보가 무엇인지 알려 줍니다.

**참고** 두 웹 UI 위치에 표시된 상태 페이지는 지정된 노드에 구성된 전체 프로세스의 하위 집합을 표시합니다. 모든 프로세스를 보려면 TSM CLI 명령 `tsm status -v`를 실행해야 합니다.

- TSM(Tableau 서비스 관리자) 관리자는 TSM에서 TSM 상태 페이지에 액세스하여 페이지를 볼 수 있습니다. 이 페이지를 보려면 TSM에 로그인할 수 있어야 합니다. TSM 로그인에 대한 자세한 내용은 [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server-linux/ko-kr/sign_in_tsm.htm)을 참조하십시오.
- Tableau Server 관리자는 Tableau Server 웹 UI에 표시되는 Tableau Server 상태 페이지에 액세스할 수 있습니다. 이 페이지에는 Tableau Server 프로세스가 나타나며, 프로세스가 예상대로 실행되지 않는 경우 문제 해결 문서에 대한 링크가 함께 나타납니다. 프로세스의 상태 표시기를 마우스오버하면 도구 설명에 프로세스가 실행되고 있는 노드 이름과 포트가 표시됩니다. Tableau Server 상태 페이지에는 TSM 프로세스가 표시되지 않습니다. Tableau Server에 관리자로 로그인하는 것에 대한 자세한 내용은 [Tableau Server 관리 영역에 로그인](https://help.tableau.com/current/server-linux/ko-kr/sign_in_server_admin.htm)을 참조하십시오.

### TSM(Tableau 서비스 관리자) 상태 페이지

TSM 상태 페이지에는 TSM 컨트롤러 및 라이선스 서버를 비롯한 서버 프로세스의 상태가 표시됩니다. 이 두 프로세스는 Tableau Server 상태 페이지에 표시되지 않습니다.

![서버 노드 세 개의 프로세스 상태를 표시하는 테이블입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/statusTSM.png)

테이블 맨 아래에 가능한 상태 표시기가 나열되어 있습니다.

![활성, 사용 중, 성능이 저하됨, 오류, 중지됨의 다섯 가지 시스템 상태 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/statusTSM-icons.png)

### Tableau Server 상태 페이지

![Server 프로세스 상태입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/statusServer.png)

테이블 맨 아래에 가능한 상태 표시기가 나열되어 있습니다.

![활성, 사용 중, 비활성, 라이선스 없음, 중단, 상태를 알 수 없음 등 여섯 가지 상태 표시입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/statusServer-icons.png)

Tableau Server가 올바르게 작동하면 대부분의 프로세스가 활성, 사용 중 또는 비활성(리포지토리)으로 표시됩니다.

- **활성** - 프로세스가 예상대로 작동하고 있습니다. 가능한 활성 상태에 대한 자세한 내용은 [서버 프로세스 문제 해결](https://help.tableau.com/current/server-linux/ko-kr/service_status_troubleshoot.htm)에서 '파일 저장소'를 참조하십시오.
- **사용 중** - 프로세스에서 일부 작업이 완료되는 중입니다. 자세한 내용은 [서버 프로세스 문제 해결](https://help.tableau.com/current/server-linux/ko-kr/service_status_troubleshoot.htm)에서 '파일 저장소 및 리포지토리'를 참조하십시오.
- **비활성** - 리포지토리가 비활성 모드에 있거나 프로세스에서 트래픽을 수신할 수 없습니다. 자세한 내용은 [서버 프로세스 문제 해결](https://help.tableau.com/current/server-linux/ko-kr/service_status_troubleshoot.htm)에서 리포지토리와 인덱스 및 검색 서버를 참조하십시오.
- **라이선스 없음** - 프로세스에 라이선스가 없습니다.
- **중단** - 프로세스가 중단되었습니다. 이 상태의 의미는 프로세스에 따라 다릅니다.
- **상태를 알 수 없음** - Tableau Server에서 프로세스 상태를 확인할 수 없습니다.

추가적인 정보가 있는 경우에는 상태 아이콘 아래에 메시지가 나타나고 적절한 설명서에 대한 링크가 나타납니다.

![제거할 준비가 된 파일입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/status_filestore_ready.png)

**참고:** Tableau Server는 자체 수정되도록 설계되었습니다. 서비스 또는 프로세스가 응답을 중지하거나 중단되면 Tableau Server가 다시 시작을 시도합니다. 완료하는 데 15~30분이 소요될 수 있습니다. 따라서 서비스 또는 프로세스 알림에 즉시 대응하는 것은 비생산적일 수 있습니다. 특히 다시 시작하는 동안 요청을 처리할 수 있는 중복 서비스가 있는 설치에서는 더욱 그렇습니다.

프로세스 상태 문제 해결에 대한 자세한 내용은 [서버 프로세스 문제 해결](https://help.tableau.com/current/server-linux/ko-kr/service_status_troubleshoot.htm)을 참조하십시오.

### 외부 노드

일부 프로세스는 Tableau Server 외부에 구성할 수 있습니다. 예를 들어 파일 저장소는 SAN 또는 NAS에서 구성할 수 있고 리포지토리는 AWS RDS 인스턴스에 배포할 수 있습니다. 그와 같은 경우 Tableau Server 상태 페이지에는 이러한 프로세스가 **외부 노드**에 **E** 상태로 표시되며, TSM(Tableau 서비스 관리자) 상태 페이지에는 이러한 프로세스가 외부에 구성되었음을 나타내는 확인 표시와 함께 **외부**에 표시됩니다.

**Tableau Server 외부에 구성된 파일 저장소를 보여 주는 TSM(Tableau Server Manager) 상태 페이지:**

![외부 파일 저장소가 선택된 Tableau Server Manager 상태 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tsm-status-external-file-store.png)

**Tableau Server 외부에 구성된 파일 저장소를 보여 주는 Tableau Server 상태 페이지:**

![Tableau Server 프로세스의 현재 상태를 보여주는 테이블입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/server-status-external-file-store.png)

## 이 섹션의 다른 문서