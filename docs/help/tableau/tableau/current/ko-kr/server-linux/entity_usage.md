---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4664029317e41c0b4b19add4a18d68ef41584e9acbeaf3f207593fabe65e5928
title: shareProductUsageDataSettings 엔터티
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/entity_usage.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 939ca7dfb9c81766c382fbcb763e70630aa1415742112bf038abdb0c6e31ba2e
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# shareProductUsageDataSettings 엔터티

이 엔터티를 구성하기 전에 [제품 사용량 데이터](https://help.tableau.com/current/server-linux/ko-kr/config_general.htm#product_data)를 참조하여 Tableau가 수집하는 동작 및 사용량 데이터에 대해 확인하십시오. 기밀 데이터베이스 값은 절대 포함되지 않습니다.

아래의 구성 파일 템플릿을 사용하여 json 파일을 만듭니다. 옵션을 적절한 값으로 채운 후 다음 명령으로 json 파일을 전달하고 설정을 적용합니다.

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.

## 구성 템플릿

이 템플릿을 사용하여 제품 사용량 데이터 설정을 구성합니다.

**중요:** 모든 엔터티 옵션은 대/소문자를 구분합니다.

구성 파일, 엔터티 및 키에 대한 자세한 설명은 [구성 파일 예제](https://help.tableau.com/current/server-linux/ko-kr/config_file_example.htm)를 참조하십시오.

{
  "configEntities": {
	"shareProductUsageDataSettings": {
		"\_type": "shareProductUsageDataSettingsType",
		"enabled": "true"
        }
     }			
 }

## 구성 파일 참조

다음 목록에는 `"shareProductUsageDataSettings"` 엔터티 집합과 함께 포함할 수 있는 모든 옵션이 나열되어 있습니다.

\_type

필요한 값: `shareProductUsageDataSettingsType`

enabled

옵션: `true` 또는 `false`

기본값인 `true`는 사용자 서버의 제품 사용량 데이터를 Tableau와 공유합니다.