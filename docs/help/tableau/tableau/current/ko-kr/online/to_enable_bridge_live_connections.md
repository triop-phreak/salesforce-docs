---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b255ed7a1627b06048c2746e213f19da85ab8984d40ecab9ea0d074de6f3f20
title: 풀 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a50721769d8b53510695db1453c239c57adbe58c20407741ca57979420de9539
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 풀 구성

이 항목에서는 사이트 관리자가 Bridge 클라이언트의 풀링을 구성하고 관리하는 방법에 대해 설명합니다.풀링을 사용하면 사이트 전체의 클라이언트가 사설망 데이터에 연결하는 데이터 원본 또는 가상 연결에 대한 데이터 새로 고침 작업의 부하를 분산하여 처리할 수 있습니다.

풀의 목적은 데이터 새로 고침 작업을 사설망 내의 도메인으로 액세스 범위가 지정된 풀의 사용 가능한 클라이언트 간에 분산(또는 로드 균형 조정)하는 것입니다.풀은 도메인에 매핑됩니다. 따라서 사설망의 보호되는 도메인으로 액세스를 제한하여 특정 데이터를 최신 상태로 유지하고 보안을 유지하는 용도로 풀을 사용할 수 있습니다.풀은 라우팅 규칙을 통해 도메인에 매핑됩니다. 따라서 사설망의 보호되는 도메인으로 액세스를 제한하여 특정 데이터를 최신 상태로 유지하고 보안을 유지하는 용도로 풀을 사용할 수 있습니다.

Tableau Cloud는 풀의 사용 가능한 클라이언트에 작업을 무작위로 분산합니다.작업 중 클라이언트 연결이 끊기면 진행 중인 작업이 실패합니다.하지만 라이브 쿼리는 수동 개입 없이 풀의 다른 클라이언트에서 즉시 재시도됩니다.

데이터 새로 고침 작업을 수행하는 풀의 클라이언트는 임의로 선택되지만 어떤 이유로든 클라이언트가 더 이상 작업을 수행할 수 없는 경우 자동으로 풀의 다른 사용 가능한 클라이언트로 작업이 라우팅되어 처리됩니다.클라이언트 풀을 지원하거나 관리하기 위해 사이트 관리자나 사용자가 추가로 개입할 필요가 없습니다.

풀링은 하나 이상의 사설망 데이터에 연결하는 데이터 원본 또는 가상 연결을 최신 상태로 유지하는 데 최적화되어 있습니다.Bridge(레거시) 일정을 사용하는 데이터 원본에는 풀링 지원이 제공되지 않습니다.

일반적으로 풀링은 다음과 같은 상황에 최적화되어 있습니다.

- **Bridge가 중요 서비스로 사용됩니다.**클라이언트가 사용할 수 없게 된 경우에도 라이브 쿼리 및 예약된 새로 고침을 지원을 사용할 수 있어야 하는 조직인 경우.
- **클라이언트가 대용량입니다.**기존 사이트 트래픽이 클라이언트의 현재 용량을 초과하는 경우.
- **파일 기반 데이터 원본에 대한 Tableau Cloud 관리 일정.**Bridge 클라이언트 버전 2021.4.3부터 Bridge 풀에서 파일 기반 데이터 원본에 Bridge 새로 고침 일정을 사용할 수 있습니다.
- **여러 사설망의 데이터를 최신 상태로 유지**
- **가상 연결.**(Data Management 필요) 사설망 데이터에 연결하는 가상 연결에서 데이터를 새로 고치려면 Bridge가 필요합니다.가상 연결에 대한 자세한 내용은 [가상 연결 및 데이터 정책 정보](https://help.tableau.com/current/online/ko-kr/dm_vconn_overview.htm)를 참조하십시오.

### 풀 구성 전

사이트의 클라이언트 풀을 구성하기 전에 다음을 검토하십시오.

- 클라이언트가 설치되어 실행 중이어야 합니다.소프트웨어 및 하드웨어에 대한 자세한 내용은 [Bridge 배포 계획](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm#system)을 참조하십시오.
- 클라이언트는 서비스로 실행되도록 구성되어 있습니다.자세한 내용은 [응용 프로그램 및 서비스 모드](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm#mode)를 참조하십시오.
- 클라이언트에 인증된 사용자는 Tableau Cloud 사이트 관리자입니다.Bridge 배포에 대한 자세한 내용은 [Bridge 배포 계획](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm)을 참조하십시오.
- 가상 연결을 최신 상태로 유지하려면 풀의 모든 클라이언트에서 Bridge 2021.4 이상을 실행해야 합니다.
- 파일 기반 데이터 원본의 부하를 분산하려면 다음을 확인하십시오.
    - 풀의 모든 클라이언트에서 Bridge 2021.4.3 이상을 실행하고 있습니다.
    - 파일 데이터에 대한 참조에는 서버 이름 또는 호스트 이름이 포함된 전체 UNC 파일 경로를 사용해야 합니다.자세한 내용은 [Bridge 클라이언트 정보](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm)를 참조하십시오.
    - 파일 기반 데이터 원본은 추출 전용입니다.

#### 사용자 역할에 대한 참고 사항

사이트 관리자 또는 사이트 관리자 역할이나 사이트 관리자 Creator 역할이 있는 사용자만 풀링된 클라이언트를 구성하고 유지 관리할 수 있습니다.클라이언트에 인증된 사용자 유형에 관계없이 사이트 관리자만 새 풀을 추가하고, 풀에 클라이언트를 추가하고, 풀에서 클라이언트를 제거하고, 풀의 클라이언트를 모니터링할 수 있습니다.

#### 새로 고침 작업에 대한 참고 사항

페이지에 Bridge 새로 고침 일정을 사용하는 모든 Bridge 새로 고침 작업 중에서 완료된 작업, 진행 중인 작업, 보류 중인 작업, 취소된 작업 및 일시 중단된 작업을 표시할 수 있습니다.여기에는 파일 기반 및 비 파일 기반 데이터 원본에 대한 새로 고침이 포함됩니다.자세한 내용은 [Bridge 새로 고침 작업 정보](https://help.tableau.com/current/online/ko-kr/server_backgrounder_job_management.htm#bridge)를 참조하십시오.Bridge 작업을 모니터링하는 다양한 방법에 대한 자세한 내용은 [데이터 새로 고침 작업 모니터링](https://help.tableau.com/current/online/ko-kr/to_bridge_manage.htm#monitor)를 참조하십시오.

### 1단계: 클라이언트가 사이트에 연결할 수 있는지 확인

Bridge가 사이트에서 작동하기 위해서는 클라이언트가 사이트에 인증할 수 있어야 합니다.

1. 사이트 관리자 자격 증명을 사용하여 Tableau Cloud에 로그인하고 설정 페이지로 이동합니다.
2. **인증** 탭을 클릭하고 연결된 클라이언트 머리글 아래에서 **클라이언트가 이 Tableau Cloud 사이트에 자동으로 연결하도록 허용** 확인란이 선택되었는지 확인합니다.이 확인란에 대한 자세한 내용은 [연결된 클라이언트에서 사이트 액세스](https://help.tableau.com/current/online/ko-kr/to_connected_clients.htm)를 참조하십시오.
    
    **참고:** 사용되는 경우 연결된 클라이언트 옵션을 사용하도록 설정하여 Tableau 인증을 통한 다단계 인증을 지원해야 합니다.연결된 클라이언트가 사이트에서 사용되지 않도록 설정된 경우 Bridge는 Tableau 사용자 이름 및 비밀번호 인증만 지원할 수 있습니다.

### 2단계: 풀 구성

Bridge 2021.4 이상 클라이언트가 필요한 풀을 사용하면 라이브 쿼리 및 추출 새로 고침 작업을 해당하는 사설망으로 라우팅하는 데 도움이 됩니다.풀을 사용하여 여러 사설망에 분산된 데이터에 액세스하고, 파일 기반 데이터 원본에 대한 추출 새로 고침을 사용하며 가상 연결에 대한 데이터 새로 고침 작업을 지원할 수 있습니다.

1. Bridge 탭의 풀링 아래에서 새 풀 추가 단추를 클릭합니다.
2. 대화 상자에서 풀 텍스트 상자에 새 풀 이름을 입력하고 저장을 클릭합니다.

1개 이상의 풀이 구성되면 게시 프로세스의 일부로 Tableau Cloud가 특정 데이터 원본 또는 가상 연결을 Bridge 및 클라이언트 풀에 자동으로 연결합니다.

### 3단계: 풀의 라우팅 규칙 구성

라우팅 규칙은 사설망 도메인(또는 IP 주소) 및 선택적으로 하나 이상의 프로젝트에 대해 어떤 풀이 라이브 쿼리와 추출 새로 고침을 처리해야 하는지를 Tableau Cloud에 알려 줍니다.Tableau Cloud의 사이트 **설정 > 라우팅 규칙**에서 이러한 규칙을 관리할 수 있습니다.자세한 구성 단계는 [라우팅 규칙 관리](https://help.tableau.com/current/online/ko-kr/routing_rules.htm)를 참조하십시오.

조직의 풀과 라우팅 규칙을 합한 총 수는 100을 초과할 수 없습니다.

#### 라우팅 기준

라우팅 결정은 호스트 이름 또는 IP 주소만을 기준으로 이루어지며, 라우팅 규칙을 사용하는 경우 데이터 원본 또는 가상 연결이 포함된 프로젝트만을 기준으로 합니다.연결 문자열과 개별 연결 매개 변수는 평가되거나 라우팅에 사용되지 않습니다.

#### 규칙 유형

- **허용**: 일치하는 사설망 트래픽을 지정된 명명된 풀에 매핑합니다.
- **차단**: 지정된 도메인에 대한 Bridge 연결을 사이트 전체에서 차단합니다.차단 규칙에는 풀이 할당되지 않으며 사이트 전체에 적용됩니다(특정 프로젝트에 대해서만 도메인을 차단할 수는 없음).

#### 풀 간 공유 도메인

프로젝트 범위를 지정하지 않으면 하나의 도메인은 하나의 풀에만 매핑됩니다.라우팅 규칙을 사용하면 각 규칙에 따라 도메인이 고유한 프로젝트 집합과 쌍을 이루는 한, 여러 풀이 동일한 도메인을 공유할 수 있습니다.

예: 동일한 도메인을 서로 다른 풀로 라우팅

여러 프로젝트에서 전용 클라이언트 리소스를 사용하여 동일한 기본 호스트에 액세스해야 하는 경우:

- 규칙 1: 호스트 `database.myco.lan` + 프로젝트 A → 풀 A로 라우팅
- 규칙 2: 호스트 `database.myco.lan` + 프로젝트 B → 풀 B로 라우팅

각 규칙에 따라 호스트 도메인이 고유한 프로젝트와 쌍을 이룹니다.따라서 두 풀 모두 충돌 없이 도메인을 공유할 수 있습니다.

#### 도메인 및 IP 사양 관리

라우팅 규칙을 구성할 때 데이터 원본 연결 또는 가상 연결에 사용되는 서버 이름 또는 IP 주소를 지정합니다.

- **정확한 도메인 이름**: FQDN 또는 PQDN을 사용할 수 있습니다(예: mssql.myco.lan, fitness-challenge).포트 번호는 허용되지 않습니다.
- **와일드카드**: 하위 도메인을 포함하려면 마침표 바로 앞에 선행 와일드카드를 사용합니다(예: \*.myco.lan).
- **정확한 IPv4 주소**: 리터럴 IPv4 주소입니다(예: 192.168.0.50).IPv6 주소는 지원되지 않습니다.
- **서브넷 범위**: CIDR 표기법을 사용하여 IP 범위를 정의합니다(예: 10.0.0.0/16).

참고: 라우팅 규칙에서 `*.tableau.com`을 사용하지 마십시오.`*.online.tableau.com` 도메인은 아웃바운드 연결에 대한 프록시 필터링에 사용됩니다.

#### 라우팅 규칙 구문 및 지침

Bridge 트래픽을 라우팅하거나 제한할 도메인 및 프로젝트를 지정할 때는 다음 규칙을 사용합니다.

- 풀과 라우팅 규칙을 합한 총 수는 100을 초과할 수 없습니다.
- 각 도메인 및 프로젝트 조합은 고유해야 하며, 중복 조합은 저장할 수 없습니다.
- 지정된 도메인 또는 IP는 할당된 풀의 모든 Bridge 클라이언트에서 액세스할 수 있어야 합니다.
- 프로젝트 기반 라우팅은 이를 사용하는 통합 문서나 흐름이 아니라 게시된 데이터 원본 또는 가상 연결이 포함된 프로젝트를 평가합니다.웹에서 작성된 콘텐츠는 도메인을 기준으로만 일치하는지 확인합니다.
- 허용 규칙을 만들기 전에 명명된 풀이 하나 이상 존재하는지 확인합니다.기본 풀은 이전 버전과의 호환성을 위해 계속 사용할 수 있지만 명명된 풀이 권장됩니다.
- 선택 사항인 선행 와일드카드(\*)는 모든 하위 도메인을 포함하며 바로 뒤에 마침표가 와야 합니다(`*.myco.com`).
- 포트 번호를 포함하지 않습니다.정확한 도메인 이름은 FQDN 또는 PQDN일 수 있습니다.
- 도메인 항목은 영숫자 문자(`A–Z, a–z, 0–9`) 및 일반 기호(`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`)를 지원합니다.

**참고:** 라우팅 규칙에서 `*.tableau.com`을 사용하지 마십시오. `*.online.tableau.com` 도메인은 아웃바운드 연결에 대한 프록시 필터링에 사용됩니다.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">시나리오</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">설명</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">예</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">정확한 도메인 이름</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FQDN 또는 PQDN일 수 있습니다.포트 번호는 허용되지 않습니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>myco.com</code></p><p><code>

marketing.myco.com</code></p><p><code>oracle.myco.com</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">도메인 이름의 범위</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필요한 경우 선행 와일드카드(*)를 사용하여 모든 하위 도메인을 포함합니다.* 바로 뒤에 마침표가 있어야 합니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">정확한 IPv4 주소</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">IPv4 리터럴을 사용합니다(약어는 허용되지 않음).IPv6 주소는 허용되지 않습니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><p><code>255.255.0.1</code></p><p><code>


192.168.0.0</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">IPv4 주소 범위</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CIDR 서브넷 마스크 표기법을 사용하여 IPv4 주소 범위를 포함합니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">차단 규칙</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">사이트 전체에서 거부됩니다.풀과 관계없이 전체 사이트에서 일치하는 호스트에 대한 Bridge 연결을 차단합니다.풀을 할당할 수는 없습니다.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code>(차단됨)</td></tr></tbody></table>

#### 라우팅 규칙 예

**예 1: 데이터베이스 데이터**

Bridge에서 다음 작업을 수행하려는 경우를 가정합니다.

- `data.lan` 및 `sqlserver.myco.lan.`에 있는 데이터에 대해 데이터 새로 고침 작업 수행
- `oracle.myco.lan`에 있는 데이터에 대한 데이터 새로 고침 작업 방지

Bridge에서 이 시나리오를 지원할 수 있도록 사이트 **설정 > 라우팅 규칙**에서 다음 규칙을 설정합니다.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">도메인</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">규칙 유형</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">풀</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">프로젝트</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">결과</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">허용</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">풀 A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">전체</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>data.lan</code>의 데이터를 새로 고칩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">허용</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">풀 B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">전체</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>sqlserver.myco.lan</code>의 데이터를 새로 고칩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">차단</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(없음 - 사이트 전체)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">전체</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>*.myco.lan</code>(<code> oracle.myco.lan</code> 포함)에 대한 데이터 새로 고침 작업을 사이트 전체에서 차단하지만, <code>sqlserver.myco.lan</code>은 명시적 허용 규칙을 통해 차단 해제된 상태로 유지됩니다.</td></tr></tbody></table>

**예 2: 파일 데이터**

파일 데이터(`\\fileserv.myco.lan\Shared\employees.csv`)가 있다고 가정합니다.이 파일 공유에 대한 Bridge 액세스를 지원하려면 다음 도메인 패턴 중 하나를 사용하여 대상 풀에 할당된 허용 규칙을 만듭니다.

- 옵션 1: `*.lan`
- 옵션 2: `*.myco.lan`
- 옵션 3: `fileserv.myco.lan`

참고: 호스트 컴퓨터에서 공유 폴더에 대한 네트워크 액세스를 허용해야 하고, 전체 UNC 경로를 참조로 사용해야 하며, 파일 기반 데이터 원본은 추출 새로 고침만 지원합니다.

### 4단계: 클라이언트를 풀에 추가

아래의 절차를 수행하여 아직 할당되지 않은 클라이언트를 풀에 할당합니다.

**참고:** 모든 데이터에 대한 데이터 새로 고침 작업을 지원하려면 풀의 클라이언트에서 Bridge 2021.4 이상을 실행해야 합니다.

1. **할당되지 않은 클라이언트** 테이블의 Bridge 탭에서 풀에 할당하려는 클라이언트로 이동하고 할당을 클릭합니다.
2. 풀 드롭다운 메뉴에서 클라이언트에 연결하려는 풀을 선택합니다.
3. 풀에 할당하려는 할당되지 않은 각 클라이언트에 대해 2단계를 반복합니다.

## 풀링 문제 해결

**Bridge 새로 고침 작업이 아래 나열된 오류 중 하나와 함께 실패합니다.**

작업 페이지 및 비추출용 백그라운드 작업 관리 뷰에서 다음 오류를 볼 수 있습니다.

- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED"
    
    이 문제는 기본 풀과 관련된 것이며 다음 두 가지 이유 중 하나로 발생할 수 있습니다. 
    
    - 데이터 원본의 서버 주소 또는 IP 주소가 활성 라우팅 규칙과 일치하지 않는 경우입니다.이로 인해 새로 고침 작업이 할당된 클라이언트가 없을 수 있는 기본 풀로 라우팅됩니다.데이터 원본의 도메인 및 프로젝트에 대한 허용 라우팅 규칙이 존재하고 해당 규칙이 활성 풀을 가리키는지 확인합니다.
    - 기본 풀에 클라이언트가 없는 경우.이 문제를 해결하려면 하나 이상의 Bridge 2020.2(또는 이상) 클라이언트를 기본 풀에 추가합니다.자세한 내용은 [4단계: 클라이언트를 풀에 추가](#step4)를 참조하십시오.
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    이 문제는 명명된 풀에 클라이언트가 없는 경우 발생할 수 있습니다.이 문제를 해결하려면 하나 이상의 Bridge 2021.4(또는 이상) 클라이언트를 명명된 풀에 추가합니다.자세한 내용은 [4단계: 클라이언트를 풀에 추가](#step4)를 참조하십시오.
- "errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH"
    
    이 문제는 새로 고침 작업이 풀에 하나 이상의 Bridge 2020.2 이상 클라이언트 없이 실행하려고 할 때 발생할 수 있습니다.이 문제를 해결하려면 하나 이상의 Bridge 2020.2(또는 이상) 클라이언트를 풀에 추가합니다.자세한 내용은 [3단계: 풀의 라우팅 규칙 구성](#step3)를 참조하십시오.
- "errorID=NO\_POOLED\_AGENTS\_CONNECTED"
    
    이 문제는 풀에 데이터 새로 고침 작업을 실행하는 데 사용할 수 있는 클라이언트가 없을 경우 발생할 수 있습니다.자세한 내용은 위에서 [풀 구성](#status) 섹션을 참조하십시오.
- 클라이언트의 "errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY" 또는 "errorMessage: Maximum concurrency reached"
    
    지정된 시간에 실행되는 새로 고침 작업 수가 클라이언트 풀의 용량을 초과하는 경우 이러한 문제가 발생할 수 있습니다.이 문제를 해결하려면 다음을 수행할 수 있습니다. 
    
    - 풀에 여분의 클라이언트를 추가합니다.자세한 내용은 [4단계: 클라이언트를 풀에 추가](#step4)를 참조하십시오.
    - 각 클라이언트에서 **connectionPool** 설정의 크기를 늘립니다.자세한 내용은 [Bridge 클라이언트 설정 변경](https://help.tableau.com/current/online/ko-kr/to_sync_change_computer_site.htm#poolcapacity)을 참조하십시오.
- **"errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE"**
    
    Tableau 2021.4부터 이 문제는 데이터 새로 고침 작업을 실행하기 위해 풀의 클라이언트를 Bridge 2021.4 이상으로 업그레이드해야 하는 경우 발생할 수 있습니다.클라이언트 업그레이드에 대한 자세한 내용은 [Bridge 설치](https://help.tableau.com/current/online/ko-kr/to_bridge_install.htm#upgrade-bridge)를 참조하십시오.
- **중복 라우팅 규칙 또는 일치하지 않는 프로젝트 오류**
    
    쿼리가 라우팅되지 않거나 오류가 발생하는 경우:
    
    - **중복 규칙**: 정확히 동일한 도메인과 프로젝트를 결합하는 중복 규칙이 없는지 확인합니다.
    - **프로젝트 일치**: 데이터 원본 또는 가상 연결이 규칙에 지정된 프로젝트에 있는지 확인합니다.콘텐츠를 다른 프로젝트로 이동한 경우 그에 따라 규칙을 업데이트하십시오.
    
    자세한 문제 해결 지침은 [라우팅 규칙 관리](https://help.tableau.com/current/online/ko-kr/routing_rules.htm)를 참조하십시오.

**Bridge 클라이언트가 로그아웃됨**

많은 수의 클라이언트를 동일한 Windows 서비스 계정으로 배포한 경우 이 문제가 발생할 수 있습니다.한 Windows 서비스 계정에서 10개 이상의 클라이언트가 실행되고 있는 경우 계정 보안 조치로 인해 클라이언트가 로그아웃될 수 있습니다.자세한 내용은 [Windows 서비스 계정](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm#windows)을 참조하십시오.

**기타 잠재적인 풀링 문제**

풀링과 관련된 문제를 진단하려면 Bridge 클라이언트 컴퓨터에서 클라이언트에 대한 다음 로그 파일을 검토하십시오. _tabbridgeclijob\_<process\_id>_, _jprotocolserver\_<process\_id_\>, _stdout\_jocolprotserver\_<process\_id>_자세한 내용은 [Bridge 클라이언트 설정 변경](https://help.tableau.com/current/online/ko-kr/to_sync_change_computer_site.htm#log-config)을 참조하십시오.

**새 풀을 추가하는 동안 오류 발생, 내부 시스템 오류 발생**

풀과 라우팅 규칙을 합한 총 수가 100개 제한을 초과하는 경우 발생합니다.