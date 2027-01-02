---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fcb16a5e1afedfbd68a8144563855db632ccca67d217c09f036d6ad827b2116
title: kerberosSettings 엔터티
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/entity_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/entity_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 118cd4b0df8b2500bc1666fbbd602e8333c8e6e791e0d833327fd8e4b41f666b
description: Reference for the kerberosSettings entity to configure Kerberos authentication via JSON.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# kerberosSettings 엔터티

Kerberos 인증을 구성하기 전에 [Kerberos 요구 사항](https://help.tableau.com/current/server-linux/ko-kr/kerberos_requ.htm)을 검토하십시오.

아래의 구성 파일 템플릿을 사용하여 json 파일을 만듭니다. 옵션을 적절한 값으로 채운 후 다음 명령으로 json 파일을 전달하고 설정을 적용합니다.

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.

## 구성 템플릿

이 구성 템플릿을 사용하여 Kerberos 설정을 구성합니다.

**중요:** 모든 엔터티 옵션은 대/소문자를 구분합니다.

구성 파일, 엔터티 및 키에 대한 자세한 설명은 [구성 파일 예제](https://help.tableau.com/current/server-linux/ko-kr/config_file_example.htm)를 참조하십시오.

Kerberos 인증의 초기 구성을 마친 후 [tsm authentication kerberos <commands>](https://help.tableau.com/current/server-linux/ko-kr/cli_authentication_tsm.htm#TSMKerb) 하위 범주를 사용하여 추가 값을 설정합니다.

{
  "configEntities": {
	"kerberosSettings": {
		"\_type": "kerberosSettingsType",
		"enabled": "true",
		"keytabFile": "/path/to/keytab\_file"
        }
     }			
 }

## 구성 파일 참조

다음 목록에는 `"kerberosSettings"` 엔터티 집합과 함께 포함할 수 있는 모든 옵션이 나열되어 있습니다.

옵션

값

enabled

옵션: `true` 또는 `false`

Kerberos 인증을 사용하도록 설정합니다.

keytabFile

필수 항목입니다.

올바른 Kerberos keytab 파일의 경로입니다.

dBClasses

전역 자격 증명에 대한 쉼표로 구분된 데이터베이스 클래스 목록입니다. Cloudera 데이터 원본에 연결하는 경우 필요할 수 있습니다.