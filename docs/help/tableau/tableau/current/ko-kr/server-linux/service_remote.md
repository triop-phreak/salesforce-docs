---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a56dd5212ac699ad656efa9cd01da500568e34c6cb129c1336c72d760e0c48d
title: 상태에 원격으로 액세스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/service_remote.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/service_remote.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a89648762a37e1f1217017c40ca2bc0b7bc49b78e0924f958d61eaf96ab8729
description: Grant remote access to the Tableau Server status page.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 상태에 원격으로 액세스

**참고**: 이 문서의 정보는 Tableau Server 상태 페이지를 참조합니다. Tableau Server 상태 페이지 및 TSM 상태 페이지에 대한 자세한 내용은 [서버 프로세스 상태 보기](https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm)를 참조하십시오.

서버 상태 페이지는 Tableau Server 관리자만 볼 수 있지만 다른 컴퓨터에 원격 액세스 권한을 부여하면 관리자가 아닌 사용자와 초기 Tableau Server 노드가 아닌 컴퓨터에서 컴퓨터 판독 가능한 버전의 상태 테이블(XML)에 액세스할 수 있습니다. 예를 들어 이 작업은 원격 모니터링 프로세스의 일부로 수행될 수 있습니다.

Tableau Server 상태에 대한 원격 액세스 권한을 부여하려면 다음을 수행합니다.

1. 관리자로 명령 프롬프트를 열고 다음을 입력합니다.
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v <ip address>
    ```
    
    위의 명령에서 `<ip address>`는 Tableau Server 상태 XML에 대한 원격 액세스를 설정할 컴퓨터의 IPv4 주소입니다.
    
    예를 들면 다음과 같습니다.
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31
    ```
    
    둘 이상의 컴퓨터에 대해 원격 액세스를 설정하는 경우 쉼표를 사용하여 각 IP 주소를 구분합니다.
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31,10.32.139.35
    ```
2. 구성을 변경합니다.
    
    tsm pending-changes apply
    
    보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.
    
    이제 IP 주소가 추가된 컴퓨터의 사용자는 브라우저에 또는 명령줄에서 URL `http://<server>/admin/systeminfo.xml`을 입력하여 Tableau 프로세스 상태를 볼 수 있습니다(예: `curl http://jsmith/admin/systeminfo.xml`).
    
    Tableau Server가 부하 분산 장치 또는 프록시 서버와 함께 작동하도록 구성된 경우 초기 Tableau Server 노드의 호스트 이름 또는 IP 주소를 사용하여 상태 페이지의 XML 버전에 액세스합니다.

반환되는 XML에 대한 자세한 내용은 [프로세스 상태를 XML로 가져오기](https://help.tableau.com/current/server-linux/ko-kr/service_status_xml.htm)를 참조하십시오.