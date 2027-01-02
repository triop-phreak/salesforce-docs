---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d20d10a40a9bdfdcba19b1cb5c6deb565099bba3aab2188daba349f670dc65ec
title: ID 저장소 변경
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/reconfig_change_auth.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/reconfig_change_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac2bbe3cc953ff953d8367b6eab87daa9bdccdb15265542c4e865c55bc6ec01c
description: Change the identity store on Tableau Server and restore content and permissions.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# ID 저장소 변경

인프라 또는 비즈니스 변경에 따라 Tableau Server의 ID 저장소를 변경해야 할 수 있습니다. ID 저장소에는 로컬 저장소와 외부 저장소의 두 가지 종류가 있습니다. Tableau Server를 설치할 때 로컬 ID 저장소나 외부 ID 저장소 중 하나를 구성합니다.

Tableau Server를 로컬 ID 저장소로 구성하면, 모든 사용자 및 그룹 정보가 Tableau Server 리포지토리에 저장되고 관리됩니다. 로컬 ID 저장소 시나리오에는 사용자 및 그룹에 대한 외부 출처가 없습니다.

Tableau Server를 외부 저장소로 구성할 경우 모든 사용자 및 그룹 정보가 외부 디렉터리 서비스에 의해 저장되고 관리됩니다. 사용자 및 그룹의 로컬 복사본이 Tableau Server 리포지토리에 존재해야 하므로 Tableau Server와 외부 ID 저장소가 동기화되어야 하지만 외부 ID 저장소는 모든 사용자 및 그룹 데이터에 대한 신뢰할 수 있는 원본입니다. 외부 ID 저장소의 예는 OpenLDAP 및 Active Directory입니다.

Tableau ID 저장소에 대한 자세한 내용은 [ID 저장소](https://help.tableau.com/current/server-linux/ko-kr/plan_identity_store.htm)를 참조하십시오.

로컬 저장소에서 외부 저장소로 변경하거나 외부 저장소에서 로컬 저장소로 변경할 수 있습니다. 두 경우 모두 ID 저장소 유형을 변경하려면 다음 단계를 완료해야 합니다.

1. Tableau Server를 제거했다가 다시 설치합니다. 전체 제거와 새로 설치를 위한 절차는 이 항목의 끝 부분에 있습니다.
2. 콘텐츠 및 사용 권한을 복원합니다.
    
    이러한 단계에서 "복원"이라는 용어는 사용자가 만드는 백업을 `TSM maintenance restore` 명령을 사용하여 복원하는 것을 나타내지 않습니다. 대상 Tableau Server와 다른 ID 저장소를 사용하는 Tableau Server 인스턴스에서 만들어진 백업(`.tsbak`)을 복원할 수 없습니다. 백업은 원래 Tableau Server 구성으로 돌아가야 하는 경우 안전을 위한 최상의 방법입니다.

![](/tableau/current/ko-kr/server-linux/ko-kr/Img/Road-sign-alert.png)

## 경고

Tableau Server의 설치 유형을 변경하는 프로세스는 복잡해서 많은 시간이 필요할 수 있습니다. 데이터 손실이나 콘텐츠 또는 사용자의 분리를 방지하려면 이 프로세스를 신중히 계획해야 합니다. 모든 경우에 통합 문서 및 데이터 원본에 적용된 사용자 필터는 변경 후에 수동으로 업데이트해야 합니다.

가장 중요한 작업은 Tableau Server를 다시 설치한 후 콘텐츠 및 사용 권한을 새 ID 저장소로 이동할 방법을 결정하는 것입니다.

## 콘텐츠 및 사용 권한 복원 방법

다음 목록에 Tableau Server를 다시 설치한 후 콘텐츠 및 사용 권한을 복원할 때 사용할 수 있는 두 가지 방법이 설명되어 있습니다. 환경의 요구 사항에 가장 적합한 방법을 선택하십시오.

- **방법 1: 사이트 내보내기 및 가져오기 사용** - 이 방법에서는 기존 배포의 각 사이트를 내보내는 작업부터 시작합니다. 그런 다음 새 서버를 설치하고 새 ID 저장소 유형을 사용하도록 구성합니다. 다음으로 새 서버의 기본 사이트에 새 사용자를 만듭니다. 마지막으로 모든 원래 사이트를 가져옵니다. 가져오기 단계에서 원래 ID를 기본 사이트에 만든 새 사용자에게 매핑할 수 있습니다.
    
    **참고:** Tableau Server 인스턴스 간에 사이트를 마이그레이션하는 경우 대상 사이트는 원본 사이트의 Tableau Server 버전보다 높거나 같은 Tableau Server 버전에 있어야 합니다. 원본 사이트와 대상 사이트 모두 지원되는 Tableau Server 버전에 있어야 합니다.
    
    이 방법에서는 각 사이트의 모든 콘텐츠 및 사용 권한을 내보내므로 ID 저장소 변경이 완료된 후 콘텐츠 및 사용 권한의 정확도가 높은 복제본이 필요한 조직에 적합합니다. 일부 조직에서는 인증 변경으로 인해 ID 저장소 변경이 필요합니다. 이러한 경우 종종 새 모델에서 다른 사용자 이름 구문이 필요합니다. 이 방법에는 원래 사용자 이름을 새 이름에 매핑하는 프로세스가 포함되므로 이러한 시나리오에 적합한 유연성을 제공합니다.
- **방법 2: 새로 설치, 사용자가 콘텐츠를 다시 게시** - 이 방법에서는 새 버전의 Tableau Server를 설치하고 설치 중에 새 ID 저장소 유형을 선택합니다. 사이트도 새로 만듭니다. 그런 다음 사용자를 만들고 액세스 권한을 부여한 후 통합 문서 및 데이터 원본을 다시 게시합니다. 다른 방법과 달리 이 방법에서는 기존 Tableau Server 인프라를 재사용하지 않습니다.
    
    이 방법은 데이터를 능숙하게 사용하는 자율적 사용자가 있는 소규모 배포에 가장 적합합니다. 콘텐츠가 활발하게 이동되지 않으므로 관리 측면에서는 이 방법이 가장 간단합니다. 그러나 콘텐츠의 재게시를 전적으로 사용자에게 맡기게 되므로 대규모 조직 또는 중앙 집중식 콘텐츠 감독이 요구되는 조직에서는 성공적이지 못할 수 있습니다.

## 사용자 필터

사용자 필터는 도메인에 한정됩니다. 따라서 Tableau Server의 도메인이 변경되거나 인증 유형이 변경되면 필터가 더 이상 예상대로 작동하지 않습니다. 사용자 필터는 Tableau Server에서 생성되지만 사용자가 설정한 후에는 필터가 통합 문서 및 데이터 원본에 저장됩니다. 어떠한 ID 저장소 변경 방법도 통합 문서 또는 데이터 원본의 콘텐츠를 수정하지 않습니다.

ID 저장소를 변경할 계획이라면 Tableau Desktop에서 모든 통합 문서 및 데이터 원본의 사용자 필터를 수정하는 최종 작업을 포함시켜야 합니다.

## 사용자 이름 및 Tableau ID 저장소

방법 1을 사용하는 경우 Tableau Server가 Tableau ID 저장소에 사용자 이름을 저장하는 방식을 이해하는 것이 좋습니다. Tableau의 모든 사용자 ID는 리포지토리에 저장됩니다. 이 리포지토리는 Tableau Server의 다양한 서비스를 통해 콘텐츠 사용 권한 및 사이트 멤버십을 조정합니다. 일반적으로 Active Directory에 대해 구성된 ID 저장소는 사용자 이름을 `domain\username` 형식으로 저장합니다. 일부 조직에서는 UPN(`jsmith@domain.lan`)을 사용합니다.

이와 달리 로컬 ID 저장소로 Tableau Server를 구성한 조직에서는 일반적으로 표준적인 잘린 사용자 이름(예: `jsmith`)을 만듭니다.

모든 경우 이러한 사용자 이름은 리터럴 문자열이며 Tableau ID 저장소에서 고유해야 합니다. ID 저장소 유형을 변경하는 경우 대상 인증, SSO 또는 사용자 프로비저닝 솔루션에 따라 특정 사용자 이름 형식을 사용해야 할 수 있습니다.

그러므로 모든 사용 권한, 콘텐츠 및 사용자를 유지하려면 ID 저장소 유형을 변경한 후 다음 중 하나에 해당해야 합니다.

- 새 사용자 이름이 원래 사용자 이름과 일치합니다. 또는
- 원래 사용자 이름이 새 형식에 맞게 업데이트되었습니다.

인증 변경으로 인해 ID 저장소 변경이 필요한 경우 대상 인증 체계에서 원래 사용자 이름과 다른 사용자 이름 구문이 사용될 수 있습니다. 방법 1에는 원래 사용자 이름을 새 사용자 이름에 매핑하는 프로세스가 포함됩니다.

원래 사용자 이름 형식이 새 인증 유형에서도 작동할 가능성이 있습니다. 예를 들어 로컬 ID 저장소 배포에서 UPN 이름을 사용한 경우 동일한 사용자 이름을 Active Directory 배포에 사용할 수 있습니다. 또한 사용자가 계속해서 `domain\username` 형식을 사용하여 Tableau Server에 로그인하는 경우 이 형식을 로컬 ID 저장소에 사용할 수 있습니다.

로컬 ID 저장소에서 외부 Active Directory 저장소로 변경하는 경우 [외부 ID 저장소가 있는 배포의 사용자 관리](https://help.tableau.com/current/server-linux/ko-kr/users_manage_ad.htm) 항목을 검토하여 프로세스를 계획하십시오.

## 방법 1: 사이트 내보내기 및 가져오기 사용

내보내기와 가져오기 작업에 동일한 버전의 Tableau Server를 사용해야 합니다.

1. 서버의 모든 사이트를 내보냅니다. [사이트 내보내기 또는 가져오기](https://help.tableau.com/current/server-linux/ko-kr/sites_exportimport.htm)를 참조하십시오.
2. [백업, 제거 및 다시 설치](#Back).
3. Tableau Server에 새 사용자를 만듭니다. 원래 서버의 각 사용자에 해당하는 새 사용자를 만들어야 합니다.
4. 1단계에서 내보낸 사이트를 가져옵니다. [사이트 내보내기 또는 가져오기](https://help.tableau.com/current/server-linux/ko-kr/sites_exportimport.htm)를 참조하십시오. 가져오기 중에 새 사용자를 원래 사용자에 매핑하라는 메시지가 표시됩니다.

## 방법 2: 새로 설치 - 사용자가 콘텐츠 다시 게시

ID 저장소 변경 과정에서 콘텐츠를 이동할 계획이 없는 경우에도 서버를 백업하는 것이 좋습니다.

1. [백업, 제거 및 다시 설치](#Back).
2. 사용자, 사이트 및 그룹을 만듭니다.
3. 사용자에게 새 Tableau Server를 알리고, 자격 증명을 제공하고, 사용자가 콘텐츠를 다시 게시할 수 있도록 허용합니다.

## 백업, 제거 및 다시 설치

두 방법 모두에 다음 단계가 포함됩니다. 

1. Tableau Server를 백업합니다.
2. Tableau Server를 제거합니다.
3. 새 ID 저장소 유형으로 Tableau Server를 다시 설치합니다.

### 1단계: Tableau Server 백업

계속하기 전에 서버를 백업하는 것이 좋습니다.

[TSM CLI(명령줄 인터페이스)를 사용하여 백업 만들기](https://help.tableau.com/current/server-linux/ko-kr/db_backup.htm#tsm-cli-steps)절차를 따릅니다. `backup` 명령을 `–d` 옵션과 함께 실행합니다. `–d` 옵션은 날짜 스탬프를 추가합니다.

완료되면 Tableau Server 설치에 사용되지 않은 안전한 위치에 백업 파일(`.tsbak`)을 복사합니다.

### 2단계: Tableau Server 제거

컴퓨터에서 Tableau Server를 완전히 제거합니다. [컴퓨터에서 Tableau Server 제거](https://help.tableau.com/current/server-linux/ko-kr/remove_tableau.htm)를 참조하십시오.

### 3단계: 새 인증 유형으로 Tableau Server 다시 설치

1. Tableau 고객 포털로 이동하여 Tableau 사용자 이름과 암호로 로그인한 다음 Tableau Server를 다운로드합니다.
2. Tableau Server를 설치합니다. 자세한 내용은 [Tableau Server 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_config_top.htm)을 참조하십시오. 설치 중에 새 ID 저장소 유형을 선택합니다. [초기 노드 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/config_general.htm)을 참조하십시오.