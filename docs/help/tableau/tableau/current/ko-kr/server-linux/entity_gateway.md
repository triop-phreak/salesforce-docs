---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77ddc6c4a48784b66a8416a2cf60c5d9e8d14c7199f7db05cbd7e17cfad0a231
title: gatewaySettings 엔터티
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/entity_gateway.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/entity_gateway.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c772ad22dcd6b387c584f1ac2e39a63384545ac8861c4101a63bbbdfe3175b04
description: Reference for the gatewaySettings entity to configure the Tableau Server gateway via JSON.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# gatewaySettings 엔터티

Tableau Server 컴퓨터의 게이트웨이 설정을 구성해야 합니다.

아래의 구성 파일 템플릿을 사용하여 json 파일을 만듭니다. 옵션을 적절한 값으로 채운 후 다음 명령으로 json 파일을 전달하고 설정을 적용합니다.

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.

### 게이트웨이 설정

아래 템플릿의 게이트웨이 설정은 Tableau Server에 대한 HTTP 설정을 지정합니다. SSL/TLS를 사용하는 것이 좋습니다. Tableau Server는 SSL/TLS에 포트 443을 사용하도록 하드 코딩되어 있습니다. 따라서 SSL을 사용하도록 설정한 경우 gatewaySettings 엔터티를 업데이트할 필요가 없습니다.

### 구성 템플릿

이 템플릿을 사용하여 게이트웨이 설정을 구성합니다.

**중요:** 모든 엔터티 옵션은 대/소문자를 구분합니다.

구성 파일, 엔터티 및 키에 대한 자세한 설명은 [구성 파일 예제](https://help.tableau.com/current/server-linux/ko-kr/config_file_example.htm)를 참조하십시오.

{
  "configEntities": {
	 "gatewaySettings": {
	  "\_type": "gatewaySettingsType",
	   "port": 80,
	   "sslRedirectEnabled": true,
	   "publicHost": "localhost"
	 }
	}			
 }

### 구성 파일 참조

다음 표에는 `"gatewaySettings"` 엔터티 집합과 함께 포함할 수 있는 모든 옵션이 나열되어 있습니다.

\_type

필수 항목입니다.

값: `"gatewaySettingsType"`

변경하지 마십시오.

port

HTTP 포트를 지정합니다. 기본값은 포트 80입니다.

sslRedirectEnabled

옵션: `true` 또는 `false`

publicHost

http/s 서비스의 호스트 이름을 지정합니다.

trustedIPs

Tableau Server와 통신하는 신뢰할 수 있는 IP 주소를 지정합니다. 신뢰할 수 있는 IP 주소에는 업스트림 프록시 서버 및 Tableau Server의 신뢰할 수 있는 인증에 사용되는 서버가 포함됩니다. [Tableau Server에 대한 프록시 및 부하 분산 장치 구성](https://help.tableau.com/current/server-linux/ko-kr/proxy.htm) 및 [Tableau Server에 신뢰할 수 있는 IP 주소 또는 호스트 이름 추가](https://help.tableau.com/current/server-linux/ko-kr/trusted_auth_trustIP.htm)를 참조하십시오.

Tableau Server를 클러스터에서 실행 중인 경우 클러스터의 다른 모든 노드는 이 엔터티가 업데이트하는 해당 구성 파일에 자동으로 포함됩니다. 따라서 `trustedIPs`에 대해 새 값을 지정하는 경우 다른 노드의 IP 주소를 값에 포함시켜야 합니다.

이 옵션에는 문자열 목록을 사용하며, 각 IP 또는 호스트를 따옴표로 묶고 쉼표로 구분(공백 없이)한 후 대괄호로 묶어 전달해야 합니다. 예를 들어 `["192.168.1.101","192.168.1.102","192.168.1.103"]` 또는 `["webserv1","webserv2","webserv3"]`을 사용할 수 있습니다.

trustedHosts

Tableau Server와 통신하는 신뢰할 수 있는 IP 주소를 지정합니다. 일반적으로 이 값에는 업스트림 프록시 서버 목록이 포함됩니다. trustedHosts의 값은 클라이언트 요청 대상을 결정하는 데 사용됩니다.

Tableau Server를 클러스터에서 실행 중인 경우 클러스터의 다른 모든 노드는 이 엔터티가 업데이트하는 해당 구성 파일에 자동으로 포함됩니다. 따라서 `trustedIPs`에 대해 새 값을 지정하는 경우 다른 노드의 IP 주소를 값에 포함시켜야 합니다.

이 옵션에는 문자열 목록을 사용하며, 각 IP 또는 호스트를 따옴표로 묶고 쉼표로 구분(공백 없이)한 후 대괄호로 묶어 전달해야 합니다. 예를 들어 `["192.168.1.101","192.168.1.102","192.168.1.103"]` 또는 `["webserv1","webserv2","webserv3"]`을 사용할 수 있습니다.