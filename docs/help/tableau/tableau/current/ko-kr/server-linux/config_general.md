---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 173b652996d020dfd0834ae91ddb461a926dfe0f2e3e49c2034878022338a985
title: 초기 노드 설정 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/config_general.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/config_general.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84ab503a361e2e62a4823f05d14cf127946e6a982480a5c1d8aae2637e250bc4
description: Configure essential initial Tableau Server settings like identity store, run-as account, and gateway port.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 초기 노드 설정 구성

이 항목에서는 초기 Tableau Server 설치 프로세스의 일부로 필수 서버 설정을 구성하는 방법에 대해 설명합니다.

## 필수 요건

이 항목의 절차를 계속 진행하기 전에 [Tableau Server 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_config_top.htm)에 설명된 다음 필수 요건을 완료하십시오.

- [TSM 설치 및 초기화](https://help.tableau.com/current/server-linux/ko-kr/setup.htm)
- [Tableau Server 활성화 및 등록](https://help.tableau.com/current/server-linux/ko-kr/activate.htm)

Tableau Server 트래픽에 대한 로컬 방화벽을 구성해야 할 수도 있습니다. [로컬 방화벽 구성](https://help.tableau.com/current/server-linux/ko-kr/config_firewall_linux.htm)을 참조하십시오.

Tableau Server를 활성화하고 등록한 후 설치 프로그램에 설정 페이지가 표시됩니다.

**참고**: Untranslated: Active Directory가 아닌 LDAP 디렉터리에 연결하도록 Tableau Server를 구성해야 하는 경우 TSM CLI를 사용해야 합니다.

![ID 저장소, 게이트웨이 포트, 제품 사용량 데이터 및 샘플 통합 문서를 설정할 수 있는 구성 양식입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/config_setup_default_lin.png)

### ID 저장소 설정

Tableau Server 컴퓨터의 ID 저장소 설정을 구성해야 합니다. ID 저장소는 Tableau Server 계정을 관리합니다. ID 저장소를 외부 디렉터리(예: OpenLDAP 또는 Active Directory)와 동기화되도록 구성하거나 ID 저장소를 구성하여 Tableau Server에서 계정을 관리하고 저장할 수 있습니다. Single Sign-On 솔루션(OpenID, SAML, Kerberos 등)을 사용하는 경우 ID 저장소를 구성하기 전에 다음 항목을 검토하십시오.

- [ID 저장소](https://help.tableau.com/current/server-linux/ko-kr/plan_identity_store.htm)
- [인증](https://help.tableau.com/current/server-linux/ko-kr/security_auth.htm)

**중요**: ID 저장소에 대한 설정을 구성하고 적용한 후에는 설정을 변경할 수 없습니다.

Active Directory를 선택하면 설치를 실행하는 컴퓨터에서 도메인 및 NetBIOS 필드가 채워집니다. 일부 경우 설치 시 이러한 특성이 표시되지 않을 수 있습니다. Tableau Server와 Active Directory의 연결 및 통신 방법에 대한 자세한 내용은 [외부 ID 저장소가 있는 배포의 사용자 관리](https://help.tableau.com/current/server-linux/ko-kr/users_manage_ad.htm)를 참조하십시오.

Tableau Server에 Active Directory에 대한 읽기 액세스 권한이 있어야 합니다.

단순 바인딩 또는 GSSAPI 바인딩을 사용하여 Active Directory에서 Tableau Server를 인증할 수 있습니다. Tableau Server에서 설치 중인 도메인 외부의 도메인에 대한 액세스를 요구하는 경우 중복 바인드 계정을 만들어야 합니다. 자세한 내용은 [도메인 신뢰를 위한 중복 바인드 계정](https://help.tableau.com/current/server-linux/ko-kr/runas_domain.htm#Duplicat)을 참조하십시오.

LDAP에 대해 암호화된 채널을 구성하는 것이 좋습니다. 자세한 내용은 [LDAP 외부 ID 저장소에 암호화된 채널 구성](https://help.tableau.com/current/server-linux/ko-kr/config_encrypt_ldap.htm)을 참조하십시오.

**LDAP 단순 바인딩**

![초기화 후에는 ID 저장소를 변경할 수 없다는 메시지가 표시된 ID 저장소 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tsm-ui-setup-id-store-ad-linux.png)

단순 바인딩을 사용하여 Active Directory에 인증하는 경우 도메인 계정과 비밀번호를 입력합니다.

**LDAP GSSAPI 바인딩**

![초기화 후에는 ID 저장소를 변경할 수 없다는 메시지가 표시된 ID 저장소 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tsm-ui-setup-id-store-ad-linux-gssapi.png)

GSSAPI로 바인딩하려면 자격 증명 또는 keytab 파일로 바인딩할 수 있습니다. keytab 파일을 사용하는 경우 Tableau Server 서비스 전용으로 keytab을 만드는 것이 좋습니다. 자세한 내용은 [Keytab 요구 사항 이해](https://help.tableau.com/current/server-linux/ko-kr/kerberos_keytab.htm)를 참조하십시오.

### 게이트웨이 포트

HTTP를 통한 Tableau Server에 대한 웹 액세스의 기본 포트는 포트 80입니다. Tableau Server를 처음 설치할 때 설치 프로그램에서 포트 80이 사용 중임을 확인할 경우 대체 포트(예: 8000)가 사용되고 포트 번호 상자에 해당 포트가 표시됩니다.

다른 네트워킹에서 필요로 하는 경우 포트를 변경해야 합니다. 예를 들어 Tableau Server 호스트 앞에 하드웨어 방화벽 또는 프록시가 있다면 포트 80에서 백엔드 시스템이 원치 않는 방식으로 실행될 수 있습니다.

![기본 게이트웨이 포트 번호는 80입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/config_setup_gw.png)

### 제품 사용량 데이터

기본적으로 Tableau Server는 사용량 데이터를 Tableau와 공유합니다. 이러한 사용량 데이터는 사용자의 제품 사용 방법을 이해하고, 전체 경험을 개선하고, 고도로 지능적인 기능을 구축하여 Tableau의 성능을 개선하는 데 도움이 됩니다.

사용량 데이터를 Tableau로 보내지 않으려면 이 옵션을 선택 취소합니다.

![Tableau로 사용량 데이터를 전송하는 기능을 사용하지 않도록 설정하는 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/config_setup_prod_usage.png)

설치 후 TSM 웹 UI의 TSM 유지 관리 탭 또는 TSM CLI를 사용하여 이 설정을 변경할 수도 있습니다. 자세한 내용은 [서버 사용량 데이터](https://help.tableau.com/current/server-linux/ko-kr/usage_data_server.htm)를 참조하십시오.

### 샘플 통합 문서 설치

기본적으로 Tableau Server는 서버를 초기화할 때 기본 사이트에 샘플 통합 문서를 설치합니다.

![샘플 통합 문서를 포함할 수 있는 옵션이 있는 구성 설정 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/config_setup_samples.png)

또는 설치 후 [publishsamples](https://help.tableau.com/current/server-linux/ko-kr/tabcmd_cmd.htm#publishsamples) tabcmd 명령을 사용하여 샘플을 게시할 수 있습니다.

### 설치 초기화

이 페이지에서 옵션을 구성한 후 초기화를 클릭합니다.

초기화 프로세스에 시간이 걸릴 수 있습니다. 초기화가 완료되면 다음 페이지가 표시됩니다.

![초기화 완료 성공 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/config_setup_initialize_complete.png)

먼저 ID 저장소, 게이트웨이 설정 및 샘플 통합 문서 설치를 구성합니다. 그런 다음 변경 사항을 적용하고, 선택적으로 LDAP 연결을 확인한 다음 Tableau Server를 초기화합니다.

### ID 저장소 설정 구성

Tableau Server 컴퓨터의 ID 저장소 설정을 구성해야 합니다.

**중요**: ID 저장소에 대한 설정을 구성하고 적용한 후에는 설정을 변경할 수 없습니다.

[identityStore 엔터티](https://help.tableau.com/current/server-linux/ko-kr/entity_identity_store.htm)의 json 템플릿을 사용하여 json 파일을 만듭니다. 적절한 값으로 옵션을 채운 후 다음 명령을 사용하여 json 파일을 전달할 수 있습니다.

`tsm settings import -f path-to-file.json`.

### 게이트웨이 설정 구성(선택 사항)

네트워크 요구 사항에 따라 Tableau Server 컴퓨터의 게이트웨이 설정을 구성해야 할 수 있습니다. 예를 들어 SSL을 사용하도록 설정하거나 역방향 프록시를 사용하여 Tableau Server에 대한 액세스를 구성하는 경우 게이트웨이 설정을 구성해야 할 수 있습니다. 자세한 내용은 [gatewaySettings 엔터티](https://help.tableau.com/current/server-linux/ko-kr/entity_gateway.htm)를 참조하십시오.

[gatewaySettings 엔터티](https://help.tableau.com/current/server-linux/ko-kr/entity_gateway.htm)의 json 템플릿을 사용하여 json 파일을 만듭니다. 적절한 값으로 옵션을 채운 후 다음 명령을 사용하여 json 파일을 전달할 수 있습니다.

`tsm settings import -f path-to-json-file.json`.

### 제품 사용량 데이터 구성(선택 사항)

기본적으로 Tableau Server는 사용자의 제품 사용 방법을 이해하는 데 도움이 되는 사용량 데이터를 Tableau와 공유합니다. 이 데이터는 사용자의 전체 경험을 개선하고 Tableau 성능을 개선하는 고도로 지능적인 기능을 구축하는 데 사용될 수 있습니다.

Tableau는 동작 및 사용량 데이터만 수집하며 기밀 데이터베이스 값을 수집하지 않습니다. 또한 사용량 데이터는 공유되거나 판매되지 않으며 Tableau 경험을 개선하는 목적으로만 사용됩니다.

제품 사용량 데이터를 공유하지 않으려면 [shareProductUsageDataSettings 엔터티](https://help.tableau.com/current/server-linux/ko-kr/entity_usage.htm)에서 json 파일을 사용하여 json 파일을 만들고 `false` 값을 지정합니다. 다음 명령을 사용하여 json 파일을 전달합니다.

`tsm settings import -f path-to-json-file.json`.

설치 후 TSM 유지 관리 탭 또는 TSM CLI를 사용하여 이 설정을 변경할 수도 있습니다. 자세한 내용은 [서버 사용량 데이터](https://help.tableau.com/current/server-linux/ko-kr/usage_data_server.htm)를 참조하십시오.

### 샘플 통합 문서 설치 구성(선택 사항)

기본적으로 Tableau Server는 서버를 초기화할 때 기본 사이트에 샘플 통합 문서를 설치합니다.

설치 중에 샘플 통합 문서를 설치하지 않으려면 다음 명령을 실행합니다.

`tsm configuration set -k install.component.samples -v false`

설치 후 [publishsamples](https://help.tableau.com/current/server-linux/ko-kr/tabcmd_cmd.htm#publishsamples) tabcmd 명령을 사용하여 샘플을 게시할 수 있습니다.

### 보류 중인 구성 변경 내용 적용

이제 초기 구성을 만들고 설정했으므로 이 구성을 적용해야 합니다. 구성 변경 내용을 적용하면 tsm이 구성을 커밋하기 전에 설정된 내용을 확인합니다.

Tableau Server에 구성 변경 내용을 적용하려면 다음 명령을 실행합니다.

`tsm pending-changes apply`

보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.

이 명령이 완료되면 TSM 프로세스가 실행 중이며, Tableau Server는 구성되었지만 실행되고 있지 않습니다.

### LDAP 구성 확인(선택 사항)

ID 저장소에서 LDAP를 사용하는 경우 계속하기 전에 LDAP 연결을 확인하는 것이 좋습니다.

LDAP 연결을 확인하려면 서버를 초기화하기 전에 다음 명령을 실행합니다.

`tsm user-identity-store verify-user-mappings -v <user name>`

`tsm user-identity-store verify-group-mappings -v <group name>`

사용자 및 그룹 이름은 연결하는 LDAP 서버에 있는 유효한 이름이어야 합니다. LDAP 연결이 올바르게 설정된 경우 사용자 또는 그룹 특성이 셸에 반환됩니다. 연결이 올바르게 설정되지 않은 경우 오류가 반환됩니다.

### Tableau Server 초기화 및 시작

- Tableau Server를 초기화하고 시작하려면 `--start-server` 옵션을 사용합니다.
    
    `tsm initialize --start-server --request-timeout 1800`
    
    초기화 후 시작된 서버가 실행 중인 상태로 유지되므로 시간이 절약됩니다.
- 초기화 후 Tableau Server를 재구성하려면 `--start-server` 옵션을 off로 두십시오.
    
    `tsm initialize --request-timeout 1800`
    
    초기화 후 서버가 중지됩니다.

Tableau Server를 시작합니다. 초기화 중에 `--start-server` 옵션을 사용하지 않고 Tableau Server 구성을 마친 경우 이 명령을 사용하여 서버를 시작합니다.

`tsm start --request-timeout 900`

**참고:** Tableau Server를 설치하거나 구성할 때 시간 초과가 발생하는 경우 시간 제한을 더 길게 지정해야 할 수 있습니다. 자세한 내용은 [시간 초과로 인한 설치 실패](https://help.tableau.com/current/server-linux/ko-kr/troubleshoot_linux.htm#InstallTimeout)를 참조하십시오.

## 다음 단계

초기화가 완료되면 Tableau Server 관리자 사용자 계정을 만듭니다. 자세한 내용은 [관리자 계정 추가](https://help.tableau.com/current/server-linux/ko-kr/startup.htm)를 참조하십시오.

## 이 섹션의 다른 문서