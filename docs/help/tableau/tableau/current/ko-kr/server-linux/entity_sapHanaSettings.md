---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 414ca78a242861ed95ebea3471e3dd3ab4b79baf161fee704a00c2bdf0c423d4
title: sapHanaSettings 엔터티
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/entity_sapHanaSettings.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/entity_sapHanaSettings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d60c688cf755a4bf33edf025525adc455640e7bd48d9f09df4ac63b68639ce6
description: Reference for the sapHanaSettings entity to configure SAP HANA SAML delegation.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# sapHanaSettings 엔터티

SAP HANA에 대한 SAML 위임을 구성하려면 sapHanaSettings 엔터티를 사용합니다.

계속하기 전에 [SAP HANA SSO 구성](https://help.tableau.com/current/server-linux/ko-kr/config_sap_hana_sso.htm)을 검토하십시오.

아래의 구성 파일 템플릿을 사용하여 json 파일을 만듭니다. 옵션을 적절한 값으로 채운 후 다음 명령으로 json 파일을 전달하고 설정을 적용합니다.

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.

### SAP HANA SAML 설정

아래 템플릿의 설정은 SAP HANA의 SAML 위임 시나리오에서 Tableau Server에 대한 설정을 지정합니다.

### 구성 템플릿

이 템플릿을 사용하여 신뢰할 수 있는 인증 설정을 구성합니다.

configEntities에서 참조되는 모든 파일은 로컬 컴퓨터에 위치해야 합니다. UNC 경로를 지정하지 마십시오.

**중요:** 모든 엔터티 옵션은 대/소문자를 구분합니다.

구성 파일, 엔터티 및 키에 대한 자세한 설명은 [구성 파일 예제](https://help.tableau.com/current/server-linux/ko-kr/config_file_example.htm)를 참조하십시오.

{
  "configEntities": {
	"sapHanaSettings": {
	"\_type": "sapHanaSettingsType",
	"enabled": "true",
	"usernameFormat": "username",
	"usernameCase": "preserve",
	"certFile": "path-to-cert\_file",
	"keyFile": "path-to-key\_file"
	 }
	}
}		

### 구성 파일 참조

다음 표에는 `"gatewaySettings"` 엔터티 집합과 함께 포함할 수 있는 모든 옵션이 나열되어 있습니다.

enabled

필수 항목입니다.

값: `true` 또는 `false`

usernameFormat

값: `username`, `domain_and_username` 또는 `email`

사용자 이름 자격 증명 형식을 지정합니다.

usernameCase

값: `lower`, `upper` 또는 `preserve`

사용자 입력 이름 대/소문자를 지정합니다.

certFile

로컬 컴퓨터의 인증서 파일 경로 및 이름을 지정합니다.

예를 들어 `"/var/opt/tableau/tableau_server/data/saml/saml_cert.crt"`입니다.

keyFile

로컬 컴퓨터의 인증서 키에 대한 파일 경로 및 이름을 지정합니다.

예를 들어 `"/var/opt/tableau/tableau_server/data/saml/saml_key.der"`입니다.