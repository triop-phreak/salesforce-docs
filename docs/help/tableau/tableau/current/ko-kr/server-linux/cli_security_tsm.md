---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48189c6e156ca3d4fd7452306e584680c99f3120152e3c1ed9f54577900f90f7
title: tsm security
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_security_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_security_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50ac75497b32f7356bf34e09d7b4c5c9e285315fed5b44f3c2fabb364e03b40f
description: Reference for tsm security commands to configure external gateway SSL and repository (Postgres) SSL.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm security

`tsm security` 명령을 사용하여 외부(게이트웨이) SSL 또는 리포지토리(Postgres) SSL에 대한 Tableau Server 지원을 구성합니다.리포지토리 SSL 구성에는 Tableau Desktop, Tableau Mobile 및 웹 브라우저를 포함한 Tableau 클라이언트에서 리포지토리로의 직접 연결을 통해 SSL을 사용하도록 설정하는 옵션이 있습니다.

- [tsm security authorize-credential-migration](#authorize-credential-migration)
- [tsm security cancel-credential-migrations](#cancel-credential-migrations)

- tsm security coordination-service-internal-cert
    - [tsm security coordination-service-internal-cert set](#coordination-service-internal-cert-set)
    - [tsm security coordination-service-internal-cert reset](#coordination-service-internal-cert-reset)
    - [tsm security coordination-service-internal-cert list](#coordination-service-internal-cert-list)
- tsm security custom-cert
    - [tsm security custom-cert add](#custom-cert-add)
    - [tsm security custom-cert delete](#custom-cert-delete)
    - [tsm security custom-cert list](#custom-cert-list)

- tsm security custom-indexandsearch-ssl
    - [tsm security custom-indexandsearch-ssl add](#custom-indexsearch-add)
    - [tsm security custom-indexandsearch-ssl list](#custom-indexsearch-list)

- tsm security custom-tsm-ssl
    - [tsm security custom-tsm-ssl disable](#custom-tsm-ssl-disable)
    - [tsm security custom-tsm-ssl enable](#custom-tsm-ssl-enable)
    - [tsm security custom-tsm-ssl list](#custom-tsm-ssl-list)

- tsm security external-ssl
    - [tsm security external-ssl disable](#external-ssl-disable)
    - [tsm security external-ssl enable](#external-ssl-enable)
    - [tsm security external-ssl list](#external-ssl-list)
- tsm security internal-cert
    - [tsm security internal-cert list](#internal-cert-list)
    - [tsm security internal-cert reset](#internal-cert-reset)
    - [tsm security internal-cert reset-all](#internal-cert-reset-all)
    - [tsm security internal-cert set](#internal-cert-set)
    - [tsm security internal-cert set-all](#internal-cert-set-all)
- tsm security kms
    - [tsm security kms set-mode aws](#kms-set-aws)
    - [tsm security kms set-mode azure](#kms-set-azure)
    - [tsm security kms set-mode local](#kms-set-local)
    - [tsm security kms status](#kms-status)
- tsm security maestro-rserve-ssl
    - [tsm security maestro-rserve-ssl disable](#maestro-rserve-ssl-disable)
    - [tsm security maestro-rserve-ssl enable](#maestro-rserve-ssl-enable)
- tsm security maestro-tabpy-ssl
    - [tsm security maestro-tabpy-ssl disable](#maestro-tabpy-ssl-disable)
    - [tsm security maestro-tabpy-ssl enable](#maestro-tabpy-ssl-enable)
- [tsm security regenerate-internal-tokens](#regenerate-tokens)
- tsm security repository-ssl
    - [tsm security repository-ssl disable](#postgres-ssl-disable)
    - [tsm security repository-ssl enable](#postres-ssl-enable)
    - [tsm security repository-ssl get-certificate-file](#postgres-ssl-cert)
    - [tsm security repository-ssl list](#postgres-ssl-list)
- [tsm security rotate-coordination-service-secrets](#tsm_security_rotate-coordination-service-secrets)
- 2020.2 릴리스부터 Rserve 및 TabPy 분석 확장 프로그램을 구성하려면 Tableau Server 관리 페이지를 사용하십시오.자세한 내용은 [분석 확장 프로그램에 대한 연결 구성](https://help.tableau.com/current/server-linux/ko-kr/config_r_tabpy.htm)을 참조하십시오.

## 필수 요건

SSL을 구성하려면 먼저 인증서를 구한 후 Tableau Server 게이트웨이 프로세스를 실행하는 컴퓨터에 인증서를 복사해야 합니다.클라이언트에서 직접 연결을 사용하도록 설정하려면 추가적인 준비가 필요합니다.자세한 내용은 다음 문서를 참조하십시오.

[Tableau Server에서 들어오고 나가는 외부 HTTP 트래픽에 대해 SSL 구성](https://help.tableau.com/current/server-linux/ko-kr/ssl_config.htm)

[내부 Postgres 통신에 대해 SSL 구성](https://help.tableau.com/current/server-linux/ko-kr/ssl_config_postgres.htm)

 상호(양방향) SSL에 대한 자세한 내용은 [상호 SSL 인증 구성](https://help.tableau.com/current/server-linux/ko-kr/ssl_config_mutual.htm) 및 [tsm authentication mutual-ssl 명령](https://help.tableau.com/current/server-linux/ko-kr/cli_authentication_tsm.htm#TSMMutualSSL)을 참조하십시오.

## tsm security authorize-credential-migration

Tableau 사용자에게 Content Migration Tool을 사용하여 Tableau Server 설치에서 Tableau Cloud 사이트로 내장된 자격 증명을 마이그레이션할 수 있는 권한을 부여합니다.Tableau Server와 Tableau Cloud 모두에 Advanced Management 라이선스가 있어야 콘텐츠를 마이그레이션할 수 있습니다.자세한 내용은 [통합 문서 및 데이터 원본과 내장된 자격 증명 마이그레이션](https://help.tableau.com/current/server-linux/ko-kr/cmt-migration_embedded_credentials.htm)을 참조하십시오.

[`tsm security cancel-credential-migrations`](#cancel-credential-migrations) 명령을 사용하여 권한 부여를 취소할 수 있습니다.

### 개요

`tsm security authorize-credential-migration --source-site-url-namespace <Tableau Server site ID> --destination-site-url-namespace <Tableau Cloud site ID> --destination-server-url <Tableau Cloud site url> --authorized-migration-runner <username> --destination-public-encryption-key <public key>`

### 옵션

\--source-site-url-namespace

필수 항목입니다.Tableau Server 사이트의 사이트 ID입니다.사이트 ID는 사이트를 고유하게 식별하기 위해 URL에 사용됩니다.

예를 들어 이름이 West Coast Sales인 사이트의 사이트 ID는 west-coast-sales일 수 있습니다.

\--destination-site-url-namespace

필수 항목입니다.Tableau Cloud 사이트의 사이트 ID입니다.사이트 ID는 사이트를 고유하게 식별하기 위해 URL에 사용됩니다.

\--destination-server-url

필수 항목입니다.Tableau Cloud 사이트를 배포할 포드의 URL입니다.URL을 지정할 때 후행 슬래시(`/`)를 포함해야 합니다.

Tableau Cloud에 로그인한 후 사이트 URL의 첫 번째 부분에 사용자 포드가 표시됩니다.예를 들어 `https://10az.online.tableau.com/`은 미국 - 서부(10AZ) 포드입니다.포드에 대한 자세한 내용은 [Salesforce Trust](https://status.salesforce.com/products/tableau) 페이지를 참조하십시오.

\--authorized-migration-runner

필수 항목입니다.내장된 자격 증명을 마이그레이션할 수 있는 권한이 있는 Tableau Server 사용자의 사용자 이름입니다.

\--destination-public-encryption-key

필수 항목입니다.Tableau Cloud 사이트에 생성되는 공개 키를 지정합니다.

\--expiration-time-in-days

선택 사항입니다.권한 부여가 만료되는 기간(일)입니다.기본값은 7일입니다.

**버전:** 버전 2023.1에서 사용 중지되었습니다.2023.1.0부터 이 옵션은 더 이상 유효하지 않으며, 사용할 경우 오류가 생성됩니다.만료 값은 7일로 하드 코딩되어 있습니다.

### 예

다음 예에서는 "admin"이라는 사용자에게 통합 문서 및 게시된 데이터 원본과 내장된 자격 증명을 Tableau Server 사이트 "ExampleA"에서 Tableau Cloud 사이트 "ExampleB"로 마이그레이션할 수 있는 권한을 부여합니다.이 권한 부여는 9일 후에 만료됩니다.

`tsm security authorize-credential-migration --source-site-url-namespace ExampleA --destination-site-url-namespace ExampleB --destinationServerUrl https://10ay.online.tableau.com/ --authorized-migration-runner admin --destination-public-encryption-key <public key> --expiration-time-in-days 9`

## tsm security cancel-credential-migrations

Content Migration Tool을 사용하여 내장된 자격 증명을 마이그레이션할 수 있도록 부여된 권한을 취소합니다.자세한 내용은 통합 문서 및 데이터 원본과 내장된 자격 증명 마이그레이션을 참조하십시오.

### 개요

`tsm security cancel-credential-migrations --source-site-url-namespace <Tableau Server site ID>`

### 옵션

\--source-site-url-namespace

필수 항목입니다.Tableau Server 사이트의 사이트 ID입니다.사이트 ID는 사이트를 고유하게 식별하기 위해 URL에 사용됩니다.

예를 들어 이름이 West Coast Sales인 사이트의 사이트 ID는 west-coast-sales일 수 있습니다.

## tsm security coordination-service-internal-cert list

**버전:** 버전 2026.3.0에 추가되었습니다.

구성된 조정 서비스(ZooKeeper) 인증서를 나열합니다.

### 개요

`tsm security coordination-service-internal-cert list [global options]`

## tsm security coordination-service-internal-cert reset

**버전:** 버전 2026.3.0에 추가되었습니다.

조정 서비스(ZooKeeper)를 TSM이 생성한 자체 서명 인증서로 되돌립니다.인증서를 설정할 때와 마찬가지로 클러스터 전체에서 서비스 중단 없이 순차적으로 교체하는 절차가 시작됩니다.

### 개요

`tsm security coordination-service-internal-cert reset [global options]`

## tsm security coordination-service-internal-cert set

**버전:** 버전 2026.3.0에 추가되었습니다.

조정 서비스(ZooKeeper)에 대한 사용자 지정 mTLS 인증서를 설정합니다.조정 서비스는 별도의 ZooKeeper 네임스페이스와 3단계 교체 방식을 사용하기 때문에 `[tsm security internal-cert set](#internal-cert-set)`이 아니라 자체 명령을 사용하여 구성됩니다.

이 인증서를 설정하면 클러스터 전체에서 3단계(이중 신뢰) 순차 교체가 시작되며, 완료까지 약 10~15분이 소요됩니다.

**주의**: 순환 종속성으로 인해 실패한 조정 서비스의 인증서 교체 작업이 실패할 경우 복구가 어려울 수 있으며, 전용 복구 절차를 수행하려면 서비스 중단이 발생합니다.이 교체 작업은 위험도가 높으므로 먼저 비프로덕션 환경에서 이 서비스 인증서의 호환성을 검증하는 것을 권장합니다.복구 단계는 [Tableau Server에 내부 사용자 지정 인증서 구성](https://help.tableau.com/current/server-linux/ko-kr/internal-certs-server.htm#recover-coordination-service-cert)를 참조하십시오.

### 개요

`tsm security coordination-service-internal-cert set --server-cert <file.crt> --server-key <file.key> --client-cert <file.crt> --client-key <file.key> [--server-chain <file.crt>] [--client-chain <file.crt>] [--server-passphrase <passphrase>] [--client-passphrase <passphrase>] [global options]`

### 옵션

\--server-cert <file.crt>

필수 항목입니다.유효한 PEM 인코딩 X.509 서버 인증서 파일의 경로를 지정합니다.

\--server-key <file.key>

필수 항목입니다.유효한 RSA 또는 ECC 서버 개인 키 파일(PKCS#1 또는 PKCS#8)의 경로를 지정합니다.

\--client-cert <file.crt>

필수 항목입니다.유효한 PEM 인코딩 X.509 클라이언트 인증서 파일의 경로를 지정합니다.

\--client-key <file.key>

필수 항목입니다.유효한 RSA 또는 ECC 클라이언트 개인 키 파일(PKCS#1 또는 PKCS#8)의 경로를 지정합니다.

\--server-chain <file.crt>

선택 사항입니다.서버 인증서 체인 파일의 경로를 지정합니다.

\--client-chain <file.crt>

선택 사항입니다.클라이언트 인증서 체인 파일의 경로를 지정합니다.

\--server-passphrase <passphrase>

선택 사항입니다.암호화된 서버 개인 키 파일의 암호입니다.

\--client-passphrase <passphrase>

선택 사항입니다.암호화된 클라이언트 개인 키 파일의 암호입니다.

## tsm security custom-cert add

이 명령은 SMTP 서버와 Tableau Server 간의 연결에만 적용됩니다.

Tableau Server에 사용자 지정 CA 인증서를 추가합니다.이 인증서는 선택적으로 SMTP 서버와 Tableau Server 간의 TLS 통신을 위한 신뢰 관계를 수립하는 데 사용됩니다.

사용자 지정 인증서가 이미 있는 경우 이 명령이 실패합니다.`tsm security custom-cert delete` 명령을 사용하여 기존 사용자 지정 인증서를 제거할 수 있습니다.

**참고**: 이 명령과 함께 추가하는 인증서는 다른 Tableau Server 서비스에서 TLS 연결용으로 사용할 수 있습니다.

재해 복구 계획의 일부로, Tableau Server에서 떨어진 안전한 위치에 인증서 파일의 백업을 보관하는 것이 좋습니다.Tableau Server에 추가하는 인증서 파일은 클라이언트 파일 서비스에 의해 저장되고 다른 노드에 배포됩니다.그러나 파일은 복구 가능한 형식으로 저장되지 않습니다.자세한 내용은 [Tableau Server 클라이언트 파일 서비스](https://help.tableau.com/current/server-linux/ko-kr/server_process_cfs.htm)를 참조하십시오.

### 개요

`tsm security custom-cert add --cert-file <file.crt> [global options]`

### 옵션

\-c, --cert-file <file.crt>

필수 항목입니다.유효한 PEM 또는 DER 형식의 인증서 파일 이름을 지정합니다.

## tsm security custom-cert delete

이 명령은 SMTP 서버와 Tableau Server 간의 연결에만 적용됩니다.

서버의 기존 사용자 지정 인증서를 제거합니다.이렇게 하면 새 사용자 지정 인증서를 추가할 수 있습니다.

### 개요

`tsm security custom-cert delete[global options]`

## tsm security custom-cert list

이 명령은 SMTP 서버와 Tableau Server 간의 연결에만 적용됩니다.

SMTP 서버와 Tableau Server 간의 연결에 사용되는 사용자 지정 인증서의 세부 정보를 나열합니다.

### 개요

`tsm security custom-cert list[global options]`

## tsm security custom-indexandsearch-ssl add

Tableau Server 2023.1 이상의 검색 서버 및 인덱스 서버에 대한 사용자 지정 인증서를 추가합니다.SSL 구현은 Opensearch.org TLS 구현에 기반을 둡니다.자세한 내용은 [TLS 인증서 구성](https://opensearch.org/docs/latest/security/configuration/tls/)을 참조하십시오.

\--admin <file.crt>

필수 항목입니다.

관리자 인증서 파일입니다.확장명이 .crt인 유효한 PEM 인코딩 x509 인증서의 경로를 지정합니다.

\--admin-key <file.key>

필수 항목입니다.

명명 규칙에 의한 확장명이 .key인 유효한 RSA 또는 DSA 개인 키 파일(PKCS#8)의 경로를 지정합니다.

\-- ca <file.crt>

필수 항목입니다.

신뢰할 수 있는 CA 파일입니다.확장명이 .crt인 유효한 PEM 인코딩 x509 인증서의 경로를 지정합니다.

\--node <file.crt>

필수 항목입니다.

노드 인증서 파일입니다.확장명이 .crt인 유효한 PEM 인코딩 x509 인증서의 경로를 지정합니다.이 명령은 클러스터의 각 노드에 이 인증서를 배포합니다.와일드카드 인증서를 사용하여 단일 인증서에서 전체 어레이의 노드 DN(고유 이름)을 허용합니다.

\-- node-key <file.key>

필수 항목입니다.

명명 규칙에 의한 확장명이 .key인 유효한 RSA 또는 DSA 개인 키 파일(PKCS#8)의 경로를 지정합니다.

### 개요

`tsm security custom-indexandsearch-ssl add --node <file.crt> --admin <file.crt> --node-key <file.key> --admin-key <file.key> --ca <file.crt> [parameters] [global options]`

## tsm security custom-indexandsearch-ssl list

인덱서 서버 및 검색 서버 SSL 사용자 지정 인증서 구성의 세부 정보를 나열합니다.

### 개요

`tsm security custom-indexandsearch-ssl list[global options]`

## tsm security custom-tsm-ssl disable

TSM 컨트롤러에 대한 연결에 사용자 지정 SSL 인증서를 사용하지 않습니다.자동으로 관리되는 자체 서명 인증서로 되돌립니다.

### 개요

`tsm security custom-tsm-ssl disable [global options]`

## tsm security custom-tsm-ssl enable

Tableau Server 2023.1 이상의 TSM 컨트롤러 연결에 사용자 지정 SSL 인증서를 사용합니다.이미 SSL을 사용하도록 설정했고 만료된 인증서를 업데이트해야 하는 경우 이 명령을 사용하십시오.

\-cf,--cert-file <file.crt>

필수 항목입니다.

확장명이 .crt인 유효한 PEM 인코딩 x509 인증서의 경로를 지정합니다.인증서의 주체 이름은 관리 컨트롤러를 실행 중인 Tableau 컴퓨터의 호스트 이름 또는 IP 주소와 일치해야 합니다.기본적으로 관리 컨트롤러는 Tableau Server 배포의 초기 노드에서 실행됩니다.

\-kf,--key-file <file.key>

필수 항목입니다.

명명 규칙에 의한 확장명이 .key인 유효한 RSA 또는 DSA 개인 키 파일(PKCS#8)의 경로를 지정합니다.이 키는 암호로 보호할 수 없습니다.

\--chain-file <file.crt>

선택 사항입니다.

인증서 체인 파일(.crt)의 경로를 지정합니다.

체인 파일은 서버 인증서의 인증서 체인을 형성하는 모든 인증서의 연결입니다.

파일 내의 모든 인증서는 x509 PEM 인코딩이어야 하며 파일 확장명은 .pem이 아니라 .crt여야 합니다.

\--skip-validation

선택 사항

인증 기관 루트 확인을 건너뛰려면 이 옵션을 전달합니다.

### 개요

`tsm security custom-tsm-ssl enable --key-file <file.key> --cert-file <file.crt> [global options]`

## tsm security custom-tsm-ssl list

TSM 사용자 지정 인증서 구성의 세부 정보를 나열합니다.

### 개요

`tsm security custom-tsm-ssl list[global options]`

## tsm security external-ssl disable

서버의 기존 SSL 구성 설정을 제거하고 외부 클라이언트와 서버 간의 트래픽 암호화를 중지합니다.

### 개요

`tsm security external-ssl disable [global options]`

## tsm security external-ssl enable

외부 HTTP 통신을 통한 SSL을 사용하도록 설정하고 필요한 인증서 및 키 파일을 지정합니다.

### 개요

`tsm security external-ssl enable --cert-file <file.crt> --key-file <file.key> [options] [global options]`

### 옵션

\--cert-file <file.crt>

필수 항목입니다.확장명이 .crt인 유효한 PEM 인코딩 x509 인증서의 이름을 지정합니다.

\--key-file <file.key>

필수 항목입니다.명명 규칙에 의한 확장명이 .key인 유효한 RSA 또는 DSA 개인 키 파일을 지정합니다.

\--chain-file <chainfile.crt>

인증서 체인 파일(.crt)을 지정합니다.

Mac의 Tableau Desktop에는 인증서 체인 파일이 필요합니다.일부 경우 Tableau Mobile에 대한 인증서 체인 파일이 필요할 수 있습니다.

일부 인증서 공급자는 Apache에 대한 인증서를 두 개 발급합니다.두 번째 인증서는 체인 파일로서 서버 인증서의 인증서 체인을 형성하는 모든 인증서의 연결입니다.

파일 내의 모든 인증서는 x509 PEM 인코딩이어야 하며 파일 확장명은 .pem이 아니라 .crt여야 합니다.

\--passphrase

선택 사항입니다.인증서 파일의 암호입니다.입력한 암호는 유휴 시간 중에 암호화됩니다.

**참고:** 암호를 사용하여 인증서 키 파일을 만든 경우 SAML에 SSL 인증서 키를 재사용할 수 없습니다.

\--protocols <list protocols>

선택 사항입니다.허용하거나 허용하지 않을 TLS(Transport Layer Security) 프로토콜 버전을 나열합니다.

TLS는 향상된 SSL 버전입니다.Tableau Server는 TLS를 사용하여 연결을 인증하고 암호화합니다.허용되는 값에는 Apache에서 지원하는 프로토콜 버전이 포함됩니다.프로토콜을 허용하지 않으려면 프로토콜 버전 앞에 빼기(-) 문자를 붙입니다.

기본 설정: `"all, -SSLv2, -SSLv3"`

이 기본값은 클라이언트에서 SSL v2 또는 SSL v3 프로토콜을 사용하여 Tableau Server에 연결하는 것을 명시적으로 허용하지 않습니다.하지만 TLS v1 및 TLS v1.1도 허용하지 않는 것이 좋습니다.

특정 버전의 TLS를 거부하기 전에 사용자가 Tableau Server에 연결할 때 사용하는 브라우저가 TLS v1.2를 지원하는지 확인하십시오.브라우저가 업데이트될 때까지 TLSv1.1에 대한 지원을 유지해야 할 수 있습니다.

TLS v1 또는 v1.1을 지원하지 않아도 되는 경우 다음 명령을 사용하여 TLS v1.2(`all` 값 사용)를 허용하고 SSL v2, SSL v3, TLS v1 및 TLS v1.1을 명시적으로 거부합니다.

`tsm security external-ssl enable --cert-file file.crt --key-file file.key --protocols "all -SSLv2 -SSLv3 -TLSv1 -TLSv1.1"`

## tsm security external-ssl list

게이트웨이 외부 SSL 구성과 관련된 설정 목록을 표시합니다.목록에는 사용 중인 인증서 파일의 이름이 포함되지만 위치는 포함되지 않습니다.

### 개요

`tsm security external-ssl list [global options]`

## tsm security internal-cert list

**버전:** 버전 2026.3.0에 추가되었습니다.

구성된 내부 인증서를 나열합니다.사용 가능한 서비스 이름을 표시하려면 `--name` 옵션 없이 명령을 실행합니다.단일 서비스의 구성을 표시하려면 `--name`을 지정합니다.

### 개요

`tsm security internal-cert list [--name <service>] [global options]`

### 옵션

\--name <service>

선택 사항입니다.단일 내부 서비스의 이름입니다.생략하면 사용 가능한 서비스 이름이 나열됩니다.

## tsm security internal-cert reset

**버전:** 버전 2026.3.0에 추가되었습니다.

단일 내부 서비스를 TSM에서 생성한 자체 서명 인증서로 되돌립니다.대부분의 장애 상황에서 이 명령을 실행하면 해당 서비스를 정상적인 자체 서명 인증서 상태로 복구할 수 있습니다.

이 명령은 변경 내용을 보류 중인 상태로 설정합니다.변경 내용을 적용하려면 `tsm pending-changes apply`를 실행하면 됩니다.

### 개요

`tsm security internal-cert reset --name <service> [global options]`

### 옵션

\--name <service>

필수 항목입니다.재설정할 내부 서비스의 이름입니다.사용 가능한 서비스 이름을 보려면 `tsm security internal-cert list`를 실행합니다.

## tsm security internal-cert reset-all

**버전:** 버전 2026.3.0에 추가되었습니다.

모든 내부 서비스를 TSM에서 생성한 자체 서명 인증서로 되돌립니다.대부분의 장애 상황에서 이 명령을 실행하면 모든 서비스를 정상적인 자체 서명 인증서 상태로 복구할 수 있습니다.

[`tsm security internal-cert set-all`](#internal-cert-set-all)과 마찬가지로 이 명령은 즉시 실행되며 Tableau Server를 다시 시작합니다.`tsm pending-changes apply`를 별도로 실행하지 않아도 됩니다.다시 시작 확인을 건너뛰려면 `--ignore-prompt`를 사용합니다.

### 개요

`tsm security internal-cert reset-all [--exclude <targets>] [--ignore-prompt] [global options]`

### 옵션

\--exclude <targets>

선택 사항입니다.재설정에서 제외할 대상 목록입니다.유효한 대상은 `globalCert`, `repositorySSL`, `openSearch`, `controllerSSL`, `coordinationService`이거나 `tsm security internal-cert list`에서 반환되는 개별 서비스 이름입니다.

\--ignore-prompt

선택 사항입니다.필요한 경우 확인 메시지 표시 없이 다시 시작을 수행합니다.

## tsm security internal-cert set

**버전:** 버전 2026.3.0에 추가되었습니다.

단일 내부 서비스에 대한 사용자 지정 인증서를 설정합니다.mTLS 서비스의 경우 `--client-cert-file` 및 `--client-key-file` 옵션을 사용하여 클라이언트 인증서와 키를 함께 제공해야 합니다.

이 명령은 변경 내용을 보류 중인 상태로 설정합니다.변경 내용을 적용하려면 `tsm pending-changes apply`를 실행하면 됩니다.

**참고**: 이 명령은 `--chain` 옵션을 사용하여 인증서 체인 파일을 지정합니다.일괄 명령인 [`tsm security internal-cert set-all`](#internal-cert-set-all)에서도 동일한 목적으로 `--chain-file`을 사용합니다.

### 개요

`tsm security internal-cert set --name <service> --cert-file <file.crt> --key-file <file.key> [--chain <file.crt>] [--passphrase <passphrase>] [--client-cert-file <file.crt>] [--client-key-file <file.key>] [--client-chain <file.crt>] [--client-passphrase <passphrase>] [global options]`

### 옵션

\--name <service>

필수 항목입니다.구성할 내부 서비스의 이름입니다.사용 가능한 서비스 이름을 보려면 `tsm security internal-cert list`를 실행합니다.

\--cert-file <file.crt>

필수 항목입니다.유효한 PEM 인코딩 X.509 서버 인증서 파일의 경로를 지정합니다.

\--key-file <file.key>

필수 항목입니다.유효한 RSA 또는 ECC 개인 키 파일(PKCS#1 또는 PKCS#8)의 경로를 지정합니다.

\--chain <file.crt>

선택 사항입니다.인증서 체인 파일의 경로를 지정합니다.체인 요구 사항은 [tsm security](#internal-cert-prerequisites)을 참조하십시오.

\--passphrase <passphrase>

선택 사항입니다.암호화된 개인 키 파일의 암호입니다.

\--client-cert-file <file.crt>

mTLS 서비스의 필수 항목입니다.유효한 PEM 인코딩 X.509 클라이언트 인증서 파일의 경로를 지정합니다.

\--client-key-file <file.key>

mTLS 서비스의 필수 항목입니다.유효한 RSA 또는 ECC 클라이언트 개인 키 파일(PKCS#1 또는 PKCS#8)의 경로를 지정합니다.

\--client-chain <file.crt>

선택 사항입니다.mTLS 서비스의 경우 클라이언트 인증서 체인 파일의 경로를 지정합니다.

\--client-passphrase <passphrase>

선택 사항입니다.mTLS 서비스의 경우 암호화된 클라이언트 개인 키 파일의 암호입니다.

### 예

다음 예에서는 `hyper` 서비스에 사용자 지정 인증서를 설정한 다음 보류 중인 변경 내용을 적용합니다.

`tsm security internal-cert set --name hyper --cert-file server.crt --key-file server.key --chain chain.crt`

`tsm pending-changes apply`

## tsm security internal-cert set-all

**버전:** 버전 2026.3.0에 추가되었습니다.

하나의 인증서 집합을 모든 내부 서비스에 한 번에 적용합니다.이렇게 하면 12개의 내부 인증서 유형과 기존 3개의 하위 시스템(리포지토리 SSL, TSM 컨트롤러 SSL 및 OpenSearch)이 함께 구성되어 총 15개의 내부 인증서가 설정됩니다.

**참고**: `set-all` 명령은 서비스 전반에 동일한 인증서 자료를 적용할 수 있게 해주는 편의성 기능입니다.보안 측면에서는 [`tsm security internal-cert set`](#internal-cert-set)을 사용하여 각 인증서를 개별적으로 설정하는 것이 더 안전합니다.

`tsm security internal-cert set`과 달리 이 명령은 즉시 실행되어 Tableau Server를 중지하고 재구성한 후 다시 시작합니다.`tsm pending-changes apply`를 별도로 실행하지 않아도 됩니다.다시 시작 확인을 건너뛰려면 `--ignore-prompt`를 사용합니다.

인증서 배포는 대략 비즈니스 서비스, TSM 컨트롤러 및 조정 서비스의 세 그룹으로 진행됩니다.배포 과정 중에 오류가 발생하면 해당 지점에서 배포가 중단됩니다.정상 상태로 되돌리려면 [`tsm security internal-cert reset-all`](#internal-cert-reset-all)을 사용하거나 문제를 해결한 후 다시 적용합니다.

**참고**: 이 명령은 `--chain-file` 옵션을 사용하여 인증서 체인 파일을 지정합니다.단일 서비스용 [`tsm security internal-cert set`](#internal-cert-set) 명령은 동일한 목적으로 `--chain`을 사용합니다.

### 개요

`tsm security internal-cert set-all --cert-file <file.crt> --key-file <file.key> --client-cert-file <file.crt> --client-key-file <file.key> [--chain-file <file.crt>] [--passphrase <passphrase>] [--client-passphrase <passphrase>] [--exclude <targets>] [--ignore-prompt] [global options]`

### 옵션

\--cert-file <file.crt>

필수 항목입니다.유효한 PEM 인코딩 X.509 서버 인증서 파일의 경로를 지정합니다.이 인증서는 노드 및 서비스 인증서에 매핑됩니다.

\--key-file <file.key>

필수 항목입니다.유효한 RSA 또는 ECC 서버 개인 키 파일(PKCS#1 또는 PKCS#8)의 경로를 지정합니다.

\--client-cert-file <file.crt>

필수 항목입니다.유효한 PEM 인코딩 X.509 클라이언트 인증서 파일의 경로를 지정합니다.이 인증서는 ActiveMQ 클라이언트와 OpenSearch 관리자에 매핑됩니다.

\--client-key-file <file.key>

필수 항목입니다.유효한 RSA 또는 ECC 클라이언트 개인 키 파일(PKCS#1 또는 PKCS#8)의 경로를 지정합니다.

\--chain-file <file.crt>

선택 사항입니다.인증서 체인 파일의 경로를 지정합니다.이 체인은 OpenSearch CA에 매핑됩니다.체인 요구 사항은 [tsm security](#internal-cert-prerequisites)을 참조하십시오.

\--passphrase <passphrase>

선택 사항입니다.암호화된 서버 개인 키 파일의 암호입니다.

\--client-passphrase <passphrase>

선택 사항입니다.암호화된 클라이언트 개인 키 파일의 암호입니다.

\--exclude <targets>

선택 사항입니다.작업에서 제외할 대상 목록입니다.유효한 대상은 `globalCert`, `repositorySSL`, `openSearch`, `controllerSSL`, `coordinationService`이거나 `tsm security internal-cert list`에서 반환되는 개별 서비스 이름입니다.

하나의 서비스를 제외한 모든 서비스에 공유 인증서를 사용하려면 여기에서 해당 서비스를 제외한 다음 해당 서비스 자체의 `tsm security internal-cert set` 명령으로 재정의합니다.마지막으로 적용된 명령에 따라 사용 중인 인증서가 결정됩니다.

\--ignore-prompt

선택 사항입니다.필요한 경우 확인 메시지 표시 없이 다시 시작을 수행합니다.이 옵션은 프롬프트만 표시하지 않을 뿐, 재시작 동작은 그대로 유지됩니다.

### 예

다음 예는 다시 시작 확인 메시지를 표시하지 않고 TSM 컨트롤러를 제외한 모든 내부 서비스에 하나의 인증서 집합을 적용합니다.

`tsm security internal-cert set-all --cert-file server.crt --key-file server.key --client-cert-file client.crt --client-key-file client.key --chain-file chain.crt --exclude controllerSSL --ignore-prompt`

## tsm security kms set-mode aws  

KMS 모드를 AWS로 설정합니다.

AWS KMS의 전체 ARN 문자열이 필요합니다.이 문자열은 AWS KMS 관리 페이지의 "General configuration"(일반 구성) 섹션에 있습니다.ARN은 arn:aws:kms:<region>:<account>:key/<CMK\_ID> 형식으로 표시됩니다(예: `arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567`).

자세한 내용은 [AWS 키 관리 시스템](https://help.tableau.com/current/server-linux/ko-kr/security_kms_aws.htm)을 참조하십시오.

### 개요

`tsm security kms set-mode aws --key-arn "<arn>" --aws-region "<region>" [global options]`

### 옵션

\--key-arn

필수 항목입니다.`--key-arn` 옵션은 AWS KMS 관리 페이지의 "General configuration"(일반 구성) 섹션에 있는 ARN 문자열을 직접 복사합니다.

\--aws-region

필수 항목입니다.[Amazon API 게이트웨이 테이블](https://docs.aws.amazon.com/general/latest/gr/rande.html)의 Region(지역) 열에 표시된 대로 지역을 지정합니다.

### 예

예를 들어 AWS KMS 인스턴스가 `us-west-2` 지역에서 실행되고 계정 번호는 `867530990073`이고 CMK 키는 `1abc23de-fg45-6hij-7k89-1l0mn1234567`인 경우 명령은 다음과 같습니다.

`tsm security kms set-mode aws --aws-region "us-west-2" --key-arn "arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567"`

## tsm security kms set-mode azure  

KMS 모드를 Azure Key Vault로 설정합니다.

**참고:**`tsm security kms status`를 실행하면 KMS 모드가 "Azure Key Vault"로 표시되지만 설정할 때는 "azure"로 설정합니다.

Azure Key Vault의 이름과 Azure의 키 이름이 필요합니다.

자세한 내용은 [Azure Key Vault](https://help.tableau.com/current/server-linux/ko-kr/security_kms_azure.htm)를 참조하십시오.

### 개요

`tsm security kms set-mode azure --key-name "<key_name>" --vault-name "<vault_name>" [global options]`

### 옵션

\--key-name

필수 항목입니다.Azure Key Vault에 저장된 비대칭 키의 이름입니다.

\--vault-name

필수 항목입니다.Azure Key Vault의 이름입니다.

### 예

예를 들어 Azure Key Vault 이름이 `tabsrv-keyvault`이고 키가 `tabsrv-sandbox-key01`인 경우 명령은 다음과 같습니다.

`tsm security kms set-mode azure --key-name "tabsrv-sandbox-key01" --vault-name "tabsrv-keyvault"`

## tsm security kms set-mode local  

KMS 모드를 로컬로 설정하거나 재설정합니다.로컬은 기본 KMS 모드입니다.자세한 내용은 [Tableau Server 키 관리 시스템](https://help.tableau.com/current/server-linux/ko-kr/security_kms.htm)을 참조하십시오.

### 개요

`tsm security kms set-mode local [global options]`

## tsm security kms status  

KMS 구성의 상태를 봅니다.다음과 같은 상태가 반환됩니다.

- 상태: OK는 Tableau 또는 컨트롤러 노드(다중 노드 설치의 경우)에서 KMS에 액세스할 수 있음을 나타냅니다.
- 모드: 로컬, AWS 또는 Azure Key Vault.사용되는 KMS 모드를 나타냅니다.
- 마스터 암호화 키 암호화 및 암호 해독:
    
    KMS는 마스터 추출 키(MEK) 모음을 저장합니다.각 MEK에는 다음과 같은 정보가 포함됩니다.
    
    - ID(예: 8ddd70df-be67-4dbf-9c35-1f0aa2421521)
    - “encrypt or decrypt key”(키 암호화 또는 암호 해독) 또는 “decrypt-only key”(키 암호 해독만) 상태키가 "encrypt or decrypt"(암호화 또는 암호 해독) 상태인 경우 Tableau Server는 키를 사용하여 새 데이터를 암호화합니다.그렇지 않으면 키는 암호 해독에만 사용됩니다.
    - 만든 시점의 타임스탬프(예: "Created at: 2019-05-29T23:46:54Z")
    - 암호화 및 암호 해독 키로의 첫 번째 전환: 키가 암호화 또는 암호 해독 키가 된 시간을 나타내는 타임스탬프입니다.
    - 암호 해독 전용 키로 전환: 키가 암호 해독 전용으로 전환된 시간을 나타내는 타임스탬프입니다.

반환되는 다른 값은 KMS 모드에 따라 다릅니다.

KMS 모드가 AWS인 경우 다음이 반환됩니다.

- 고객 마스터 키(CMK)의 ARN(ID)
- CMK가 존재하는 지역
- 사용 중인 루트 마스터 키(RMK)의 IDRMK는 CMK로 암호화된 키입니다.Tableau Server는 AWS KMS를 호출하여 CMK를 암호 해독합니다.그런 다음 RMK를 사용하여 마스터 추출 키(MEK)를 암호화/암호 해독합니다.RMK는 변경할 수 있지만 한 번에 하나만 존재할 수 있습니다.

KMS 모드가 Azure Key Vault인 경우 다음이 반환됩니다.

- Vault 이름: Azure Key Vault의 이름입니다.
- Azure Key Vault 키 이름: 자격 증명 모음의 키 이름입니다.

### 개요

`tsm security kms status [global options]`

## tsm security maestro-rserve-ssl disable  

Rserve 연결을 사용하지 않도록 설정합니다.

자세한 내용은 [R(Rserve) 스크립트를 흐름에 사용](https://help.tableau.com/current/prep/ko-kr/prep_scripts._R.htm#configure-rserve-server-for-tableau-server)을 참조하십시오.

## tsm security maestro-rserve-ssl enable  

Rserve 서버와 Tableau Server 버전 2019.3 이상 간의 연결을 구성합니다.

자세한 내용은 [R(Rserve) 스크립트를 흐름에 사용](https://help.tableau.com/current/prep/ko-kr/prep_scripts._R.htm#configure-rserve-server-for-tableau-server)을 참조하십시오.

### 개요

`tsm security maestro-rserve-ssl enable --connection-type <maestro-rserve-secure | maestro-rserve> --rserve-host <Rserve IP address or host name> --rserve-port <Rserve port> --rserve-username <Rserve username> --rserve-password <Rserve password> --rserve-connect-timeout-ms <RServe connect timeout>`

### 옵션

\--connection-type

보안 연결을 사용하려면 `maestro-rserve-secure`를 선택하거나 비보안 연결을 사용하려면 `maestro-rserve`를 선택합니다.`maestro-rserve-secure`를 선택하는 경우 명령줄에서 인증서 파일 경로를 지정합니다.

\--rserve-host

호스트

\--rserve-port

포트

\--rserve-username

사용자 이름

\--rserve-password

비밀번호

\--rserve-connect-timeout-ms

연결 시간 초과(밀리초)입니다.예: `--rserve-connect-timeout-ms 900000`.

## tsm security maestro-tabpy-ssl disable  

TabPy 연결을 사용하지 않도록 설정합니다.

자세한 내용은 [Python 스크립트를 흐름에 사용](https://help.tableau.com/current/prep/ko-kr/prep_scripts_TabPy.htm)을 참조하십시오.

## tsm security maestro-tabpy-ssl enable  

TabPy 서버와 Tableau Server 버전 2019.3 이상 간의 연결을 구성합니다.

자세한 내용은 [Python 스크립트를 흐름에 사용](https://help.tableau.com/current/prep/ko-kr/prep_scripts_TabPy.htm)을 참조하십시오.

### 개요

`tsm security maestro-tabpy-ssl enable --connection-type <maestro-tabpy-secure | maestro-tabpy> --tabpy-host <TabPy IP address or host name> --tabpy-port <TabPy port> --tabpy-username <TabPy username> --tabpy-password <TabPy password> --tabpy-connect-timeout-ms <TabPy connect timeout>`

### 옵션

\--connection-type

보안 연결을 사용하려면 `maestro-tabpy-secure`를 선택하거나 비보안 연결을 사용하려면 `maestro-tabpy`를 선택합니다.`maestro-tabpy-secure`를 선택하는 경우 명령줄에서 인증서 파일 -cf<인증서 파일 경로>를 지정합니다.

\--tabpy-host

호스트

\--tabpy-port

포트

\--tabpy-username

사용자 이름

\--tabpy-password

비밀번호

\--tabpy-connect-timeout-ms

연결 시간 초과(밀리초)입니다.예: `--tabpy-connect-timeout-ms 900000`.

## tsm security regenerate-internal-tokens  

이 명령은 다음 작업을 수행합니다.

1. Tableau Server가 실행 중인 경우 중지합니다.
2. 검색 서버에 Postgres 리포지토리에 대한 새로운 내부 SSL 인증서를 생성합니다.
3. 내부적으로 관리되는 모든 비밀번호에 대해 새 비밀번호를 생성합니다.
4. 모든 Postgres 리포지토리 비밀번호를 업데이트합니다.
5. 자산 키 관리를 위한 새 암호화 키를 생성하고 새 키를 사용하여 자산 키 데이터를 암호화합니다.
6. 구성 암호(마스터 키)에 대한 새 암호화 키를 생성하고 이를 사용하여 구성을 암호화합니다.
7. 이 모든 암호를 사용하여 Tableau Server를 재구성하고 업데이트합니다.분산 배포에서 이 명령은 클러스터의 모든 노드에 재구성 및 업데이트를 분산시킵니다.
8. 새 마스터 키를 다시 생성하고 이 키를 마스터 키 저장소 파일에 추가한 다음 내부용으로 새 보안 토큰을 만듭니다.
9. Tableau Server를 시작합니다.

이 명령을 실행한 후 클러스터에 노드를 추가할 예정이라면 새 노드 구성 파일을 생성하여 이 명령으로 생성된 토큰, 키 및 암호를 업데이트해야 합니다.자세한 내용은 [추가 노드 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_additional_nodes.htm)을 참조하십시오.

내부 비밀번호에 대한 자세한 내용은 [서버 암호 관리](https://help.tableau.com/current/server-linux/ko-kr/security_secret_storage.htm)를 참조하십시오.

### 개요

`tsm security regenerate-internal-tokens [options] [global options]`

### 옵션

\--ignore-prompt

선택 사항입니다.

필요한 경우 메시지 표시 없이 다시 시작을 수행합니다.이 옵션은 메시지 표시만 억제합니다.다시 시작 동작은 변경되지 않습니다.

\--request-timeout <timeout in seconds>

선택 사항입니다.

명령이 완료될 수 있도록 지정된 시간 동안 기다립니다.기본값은 1800(30분)입니다.

## tsm security repository-ssl disable

리포지토리와 다른 서버 구성 요소 간의 트래픽 암호화를 중지하고 Tableau 클라이언트의 직접 연결에 대한 지원을 중지합니다.

그러면 사용 중인 인증서 및 키 파일이 삭제됩니다.사용자 지정 인증서를 사용하는 경우(버전 2026.2.0부터 사용할 수 있는 옵션)

버전 2026.2.0부터 암호화된 리포지토리 통신에 사용자 지정 SSL 인증서 및 키를 사용하는 경우 이 명령은 사용자 지정 인증서와 키 파일을 둘 다 제거합니다.리포지토리 SSL을 다시 사용하도록 설정하려면 파일을 다시 제공해야 합니다.

### 개요

`tsm security repository-ssl disable [global-options]`

## tsm security repository-ssl enable

이 명령은 PostgreSQL 리포지토리와의 통신에 SSL 암호화를 사용하도록 설정했습니다.명령의 사용법과 동작은 사용 중인 Tableau Server 버전에 따라 달라집니다.

### 버전 2025.3.x 이하

- 로컬 리포지토리
    
    리포지토리가 로컬인 경우 이 명령을 사용하여 SSL 암호화를 사용하도록 설정하고 Postgres 리포지토리와 다른 서버 구성 요소 간의 암호화된 트래픽에 사용되는 서버의 `.crt` 및 `.key` 파일을 자동으로 생성할 수 있습니다.
- 외부 리포지토리
    
    외부 리포지토리를 사용하는 경우 이 명령을 실행하면 외부 PostgreSQL 리포지토리와 Tableau Server 구성 요소 간의 트래픽을 암호화하는 데 사용되는 서버의 `.crt` 및 `.key` 파일을 가져옵니다.

SSL을 사용하도록 설정하는 경우 Tableau 클라이언트에서 서버로의 직접 연결을 통해 SSL을 사용하도록 설정하는 옵션이 제공됩니다.

### 버전 2026.2.0 이상

위에서 설명한 명령 기능 외에도 버전 2026.2.0부터는 유효한 PEM 인코딩 x509 인증서 파일 및 키 파일의 경로를 포함하여 사용자 지정 인증서를 지정하는 옵션도 있습니다.사용자 지정 인증서를 사용하는 경우 TSM 웹 UI에서 리포지토리 SSL에 대한 옵션을 변경할 수 없습니다.리포지토리 SSL에 사용자 지정 인증서를 사용하도록 Tableau를 구성하는 방법에 대한 자세한 내용은 아래 [옵션](#RepoEnable-Options)을 참조하십시오.

### 개요

`tsm security repository-ssl enable [options] [global options]`

### 옵션

\-i, --internal-only

선택 사항입니다.이 옵션은 리포지토리가 Tableau Server에 로컬로 구성된 경우에만 적용됩니다.이 옵션은 외부 리포지토리로 구성된 Tableau Server에 사용하면 안 됩니다.

`--internal-only`로 설정된 경우 Tableau Server가 리포지토리와 다른 서버 구성 요소 사이에서 SSL을 사용하며, **tableau** 또는 **readonly** 사용자를 통한 직접 연결에서는 SSL을 지원하지만 요구하지는 않습니다.

이 옵션이 설정되지 않은 경우 Tableau Server가 리포지토리와 다른 서버 구성 요소 사이의 트래픽과 Tableau 클라이언트의 직접 연결(**tableau** 또는 **readonly** 사용자를 통한 연결)에 대해 SSL을 요구합니다.

이 옵션을 지정한 경우 [클라이언트의 직접 연결을 허용하도록 Postgres SSL 구성](https://help.tableau.com/current/server-linux/ko-kr/ssl_config_direct_cx.htm)에 설명된 단계도 완료해야 합니다.

\-c, --certificate

선택 사항입니다.이 옵션의 동작은 사용 중인 Tableau Server 버전에 따라 변경됩니다.

- 버전 2021.4.0 ~ 2025.3.x에서 이 옵션은 외부 리포지토리로 구성된 Tableau Server에만 적용할 수 있으며 설치 후 SSL 연결을 사용하거나 사용하지 않도록 설정하는 데 사용할 수 있습니다.이 옵션을 사용하면 Tableau Server와 외부 리포지토리 간에 SSL/TSL 연결을 사용할 수 있습니다.이 옵션을 사용하는 경우 외부 리포지토리의 파일 이름을 포함하여 SSL 인증서 파일의 전체 경로를 제공합니다.이 파일은 외부 리포지토리를 사용하도록 설정할 때 사용되는 파일과 같습니다.
- 버전 2026.2.x 이상에서 이 옵션은 내부 리포지토리 설치와 외부 리포지토리 설치 모두에 적용되며 설치 후 SSL 연결을 사용하거나 사용하지 않도록 설정하는 데 사용할 수 있습니다.이 옵션은 파일 이름을 포함한 SSL 인증서 파일의 전체 경로를 지정하고, `--key-file` 옵션을 사용하여 해당 인증서와 연결된 RSA 또는 DSA 개인 키 파일을 지정할 때 사용자 지정 인증서를 지정하는 데에도 사용할 수 있습니다.

\--key-file

버전 2026.2.0에 추가되었습니다.

선택 사항입니다.확장명이 `.key`인 유효한 RSA 또는 DSA 개인 키 파일을 지정합니다.이를 `--certificate` 옵션과 함께 사용하여 사용자 지정 SSL 인증서를 지정합니다.

\--passphrase

버전 2026.2.0에 추가되었습니다.

선택 사항입니다.원하는 경우 키 파일을 암호로 보호할 수 있습니다.실행 중인 Tableau Server 버전에서 관련 암호화 알고리즘이 지원되는지 확인해야 합니다.Tableau Server는 OpenSSL을 사용하여 비밀번호로 보호된 키 파일을 엽니다.

\--chain-file

버전 2026.2.0에 추가되었습니다.

선택 사항입니다.해당하는 경우 서버 인증서 뒤에 그 중간 CA 인증서를 포함하고 있는 유효한 인증서 체인 파일의 경로를 지정합니다.

## tsm security repository-ssl get-certificate-file

Tableau 리포지토리와의 SSL 통신에 사용되는 공개 인증서 파일을 가져옵니다.인증서 파일은 Tableau Server 클러스터에 포함된 리포지토리의 내부 클라이언트에 자동으로 배포됩니다.원격 클라이언트가 SSL을 통해 리포지토리에 연결할 수 있게 하려면 공개 인증서 파일을 각 클라이언트에 복사해야 합니다.

버전 2026.2.0부터 사용자 지정 리포지토리 인증서가 사용되는 경우 이 명령은 공개 인증서를 가져옵니다.

이 명령은 로컬 리포지토리를 사용하는 Tableau Server에서만 작동하며 Tableau Server가 외부 리포지토리로 구성된 경우 오류가 발생합니다.

### 개요

`tsm security repository-ssl get-certificate-file [global-options]`

### 옵션

\-f, --file

필수 항목입니다.

인증서 파일이 저장되어야 하는 전체 경로 및 파일 이름(`.cert` 확장명)입니다.중복된 파일이 있는 경우 해당 파일을 덮어씁니다.

## tsm security repository-ssl list

기존 리포지토리(Postgres) SSL 구성을 반환합니다.

### 개요

`tsm security repository-ssl list [global-options]`

## tsm security rotate-coordination-service-secrets

**버전:** 버전 2022.1에 추가되었습니다

조정 서비스의 보안 연결에 사용되는 새 인증서, 키 및 신뢰 저장소를 생성합니다.

### 개요

`tsm security rotate-coordination-service-secrets [options][global options]`

### 옵션

\--coord-svc-restart-timeout <seconds>

선택 사항입니다.

지정된 시간(초) 동안 대기한 후 조정 서비스를 다시 시작합니다.기본값은 1200(20분)입니다.

\--ignore-prompt

선택 사항입니다.

필요한 경우 메시지 표시 없이 다시 시작을 수행합니다.

\--request-timeout <seconds>

선택 사항입니다.

지정된 시간(초) 동안 대기한 후 명령을 완료합니다.기본값은 1800(30분)입니다.

## 전역 옵션

\-h, --help

선택 사항입니다.

명령 도움말을 보여 줍니다.

\-p, --password <password>

활성 상태인 세션이 없는 경우 필수 사항이며 `-u` 또는 `--username`과 함께 사용합니다.

`-u` 또는 `--username`에 지정된 사용자의 암호를 지정합니다.

암호에 공백 또는 특수 문자가 포함된 경우 암호를 따옴표로 묶습니다.

`--password 'my password'`

\-s, --server https://<hostname>:8850

선택 사항입니다.

Tableau 서비스 관리자에 대해 지정된 주소를 사용합니다. URL은 `https`로 시작하고 포트 8850을 포함하며 IP 주소가 아닌 서버 이름을 사용해야 합니다. 예: `https://<tsm_hostname>:8850`. 서버를 지정하지 않으면 `https://<localhost | dnsname>:8850`이 사용됩니다.

\--trust-admin-controller-cert

선택 사항입니다.

TSM 컨트롤러에서 자체 서명된 인증서를 신뢰하려면 이 플래그를 사용합니다. 인증서 신뢰 및 CLI 연결에 대한 자세한 내용은 [TSM 클라이언트 연결](https://help.tableau.com/current/server-linux/ko-kr/tsm_overview.htm#Connecti)을 참조하십시오.

\-u, --username <user>

활성 상태인 세션이 없는 경우 필수 사항이며 `-p` 또는 `--password`와 함께 사용합니다.

사용자 계정을 지정합니다. 이 옵션이 포함되어 있지 않으면 현재 로그인한 사용자의 자격 증명을 사용하여 명령이 실행됩니다.