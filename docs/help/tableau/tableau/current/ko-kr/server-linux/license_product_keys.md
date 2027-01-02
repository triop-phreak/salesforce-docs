---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee6f8078c401685f6cb82c4fa97ac2af696102782be990b1788ae0e63c7af2e2
title: 라이선스 모델 및 제품 키 이해
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/license_product_keys.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7050abad2ee4fdb0a7556f3f3988040262110d64675e7b7e1c376c045568c1f6
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 라이선스 모델 및 제품 키 이해

이 항목에서는 다양한 라이선스 모델 및 이와 관련될 수 있는 제품 키 또는 구독에 대해 설명합니다. Tableau Server에서 제품 키를 나타내는 방법에 대한 유용한 정보는 [tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)에서 확인할 수 있습니다. [Tableau 고객 포털](http://customer.tableausoftware.com/)에는 유형 및 시트 수를 포함한 제품 키 정보도 표시됩니다.

[tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList) (Tableau Server)를 사용하거나 Tableau 고객 포털(Tableau Desktop 및 Tableau Prep Builder)에서 제품 키를 보는 경우 제품별 접두사를 기록합니다.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>제품 키 접두사</td><td>설명</td></tr><tr><td>TC</td><td>Tableau Creator 제품 키는 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 및 <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>를 활성화 또는 비활성화하는 데 사용할 수 있습니다.</td></tr><tr><td>TD</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 제품 키는 오직 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>만 활성화 또는 비활성화하는 데 사용할 수 있습니다. 이 제품 키는 더 이상 판매되거나 제공되지 않는 레거시 제품 키입니다.</td></tr><tr><td>TS</td><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 제품 키는 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>를 활성화 또는 비활성화하는 데 사용할 수 있습니다. Tableau Server 제품 키는 역할 기반, 코어 기반 또는 기능 기반으로 작동할 수 있습니다.</td></tr></tbody></table>

## 한시적 라이선스 모델

Tableau의 한시적 라이선스 모델은 Tableau Server 사용을 허가하는 메트릭으로 정의됩니다. 한시적 라이선스는 구독 라이선스라고도 합니다. Tableau는 현재 Tableau Server에 대한 액세스 권한을 구독 라이선스로 판매하고 있습니다. 구독 라이선스 모델에서 고객은 연간 구독료를 지불합니다. 구독이 만료되면 소프트웨어 작동이 중지됩니다.

Tableau Server 구독 라이선스는 역할 기반이거나 코어 기반 구독입니다. 단일 라이선스 키는 모든 역할 및 기능과 함께 구매할 수 있으며, 이 라이선스를 USL(업데이트 가능한 구독 라이선스)라고 합니다. 전체 구매를 나타내려면 Tableau Server에서 하나의 키만 활성화하면 됩니다.

이전 구독 라이선스(USL이 아님)는 키당 하나의 역할 유형으로 제공되었으며, Tableau Server에서 구매한 구성을 얻기 위해 라이선스가 "누적"되고 함께 활성화되었습니다.

- _역할 기반 라이선스_를 사용하면 단일 컴퓨터나 클러스터 내의 여러 컴퓨터에 Tableau Server를 배포할 수 있습니다. Tableau Server에 액세스하는 각 사용자에게 라이선스가 부여되고 역할이 할당되어야 합니다. 관리자는 각 유형의 사용 가능한 라이선스를 기반으로 사용자를 추가할 수 있습니다.
- _코어 기반 라이선스_는 Tableau Server의 사용자 계정 수에 제한을 두지 않습니다. 대신, 이 라이선스는 Tableau Server를 실행할 수 있는 컴퓨터 코어의 최대 수를 제한합니다. 모든 컴퓨터의 총 코어 수가 라이선스로 허용되는 총 수를 초과하지 않는 한 Tableau Server를 단일 컴퓨터에 설치하거나 여러 컴퓨터에 멀티 노드 클러스터로 설치할 수 있습니다.
    
    Tableau Server에 설치된 모든 프로세스가 사용된 총 코어 수 계산에 포함되는 것은 아닙니다. 프로세스의 하위 집합은 "라이선스가 허가되는 프로세스"라고 합니다. 코어 라이선스는 라이선스가 허가되는 프로세스를 실행 중인 컴퓨터에서만 계산됩니다. 컴퓨터에 라이선스가 허가되는 프로세스가 하나 이상 설치되어 있는 경우 해당 컴퓨터의 코어 수가 사용된 총 코어 수에 포함됩니다. 라이선스가 허가되는 프로세스에 대한 자세한 내용은 [라이선스가 허가되는 프로세스](https://help.tableau.com/current/server-linux/ko-kr/processes.htm#LicensedProcess)를 참조하십시오.
- _업데이트 가능한 구독 라이선스_를 사용하면 라이선스를 통합하고 단일 제품 키를 사용하는 Tableau Server를 업데이트할 수 있습니다. 새로운 기능을 추가하고 용량을 조정하고 기존 Tableau Server 라이선스 하나에 라이선스 갱신을 적용할 수 있습니다. 더 이상 새 라이선스를 추가하거나 기존 라이선스를 교체할 필요가 없습니다. USL:
    
    - 유지 관리가 용이하도록 관리해야 하는 제품 키의 수를 줄여 키 관리를 단순화합니다.
    - 라이선스를 갱신하거나 용량을 조정하거나 새로운 기능을 추가한 후 Tableau Server를 다시 시작할 필요가 없으므로 서비스 중단이 최소화됩니다.

USL(업데이트 가능한 구독 라이선스)의 경우 Tableau 고객 포털의 제품 키는 새로운 기능으로 업데이트하거나 역할 수를 변경하더라도 변경되지 않습니다. USL이 아닌 구독 라이선스 모델의 경우, 각 라이선스 갱신 후 고객 포털에서 새 키를 받게 됩니다. 비 USL 구독 제품 키를 볼 때 이전 제품 키가 만료되면 TSM 웹 UI에 새로운 제품 키가 나타납니다. USL(업데이트 가능한 구독 라이선스)의 경우, UI 또는 Tableau 고객 포털에서 제품 키가 변경되지 않습니다. Tableau 고객 포털에서 USL 라이선스는 License Detail(라이선스 세부 정보) 페이지에 Is USL Key(USL 키) 확인란이 선택된 것으로 표시되거나 Licenses(라이선스) 탭의 Is USL Key(USL 키) 열에 **true**로 표시됩니다.

[tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)로 반환된 출력에서 TYPE 필드에 사용자 라이선스 메트릭에 대한 설명이 있습니다. Tableau 서비스 관리자 웹 UI에서 유형 필드(또는 열) 위로 마우스오버하면 해당 키가 USL(업데이트 가능한 구독 라이선스) 제품 키인지 확인할 수 있습니다.

### 역할 기반 라이선스 모델

Tableau는 다양한 가격대에서 다양한 기능을 부여하는 역할 기반 한시적 라이선스를 제공합니다. 역할 기반 한시적 라이선스의 유형은 Display, Viewer(뷰어), Explorer 및 Creator의 네 가지 유형이 있습니다.

- _Display 라이선스_를 사용하면 상호 작용 없이 공유 디스플레이를 통해 대시보드를 사용하는 광범위한 내부 사용자와 Tableau 콘텐츠를 공유하고 표시할 수 있습니다. Display 라이선스에는 별도의 사이트 역할이 없습니다. Display 라이선스를 사용할 때 관리자는 라이선스가 부여된 각 Display 위치에 대한 전용 로그인 계정을 만들고, 이는 개별 사용자의 로그인 계정과 동일하지 않으며, Viewer(뷰어)의 최대 사이트 역할을 할당합니다.
- _Viewer(뷰어) 라이선스_가 있는 사용자는 Tableau Server에서 통합 문서를 보고 상호 작용할 수 있습니다 Tableau Cloud. Viewer(뷰어) 라이선스가 있는 사용자는 Tableau Mobile에 액세스하고, 통합 문서에 댓글을 추가하고, 다양한 형식으로 시각 자료를 내보내고, 통합 문서 요약 데이터를 다운로드하고, 직접 구독을 만들고, 데이터 기반 알림을 받을 수 있습니다.
- _Explorer 라이선스_는 이전 Tableau Server 릴리스에서 사용할 수 있는 사용자 기반 한시적 라이선스에 해당하며, Viewer(뷰어) 라이선스로 제공되는 기능과 추가 기능을 포함합니다. Explorer 라이선스를 사용하면 웹 브라우저를 사용하는 통합 문서 작성 기능에 액세스할 수 있을 뿐만 아니라 협업 기능의 전체 집합에 액세스할 수 있습니다.
- _Creator 라이선스_는 Tableau Server를 사용할 때 다양한 기능을 제공하며 Tableau Desktop 및 Tableau Prep Builder 사용 기능을 부여합니다. Creator 라이선스는 Explorer 라이선스에 따라 사용 가능한 모든 기능을 허용하고 Tableau Server 사용 시 다음 기능을 허용합니다.
    - 새 데이터 원본에서 새 통합 문서 게시를 만들고 게시할 수 있습니다.
    - 데이터 패널에서 내장된 데이터 원본을 편집할 수 있습니다.
    - 새 데이터 연결을 만들고 게시할 수 있습니다.
    - Tableau Desktop 및 Tableau Prep Builder에서 로그인 기반 라이선스 관리 활성화를 사용합니다.

**참고**: Tableau Server 관리자는 사용 가능한 가장 높은 역할을 항상 소비합니다. Creator 역할을 포함한 제품 키가 활성화되면 Tableau Server 관리자에 이 역할이 적용됩니다. Tableau Server에서 사용할 수 있는 최상위 역할이 Explorer인 경우 서버 관리자가 Explorer 역할을 수행합니다. Creator가 현재 활성화되지 않은 서버에 Creator 역할이 추가되면 Explorer 라이선스를 사용하는 기존 서버 관리자 계정이 자동으로 Creator 라이선스를 사용하도록 변환됩니다.  
  
TSM 관리자 계정에는 라이선스가 필요하지 않습니다.

USL이 아닌 라이선스의 경우 제품 키는 Tableau Server에 라이선스를 활성화하고 추가하는 데 사용됩니다. 용량 또는 기능 업데이트를 USL이 아닌 제품 키와 함께 구매한 경우 Tableau Server 관리자가 이러한 추가 제품 키를 활성화할 수 있습니다. USL 제품 키의 경우 모든 역할 및 기능을 포함하는 제품 키 하나가 활성화됩니다. 기능 또는 역할 수를 변경하기 위해 USL 라이선스를 업데이트한 경우 추가 제품 키를 발급하거나 활성화할 필요가 없습니다.

USL(업데이트 가능한 구독 라이선스) 제품 키의 경우 키가 새 구독 기간, 기능 또는 역할 수 변경으로 업데이트되면 Server ATR 서비스가 이러한 업데이트를 자동으로 가져오므로 추가 키를 활성화할 필요가 없습니다. USL 라이선스 및 Server ATR 활성화는 이러한 변경 내용을 적용하기 위해 새로 고칠 필요가 없습니다. 모든 것은 Server ATR 서비스에서 처리됩니다. Server ATR 활성화 방법을 사용하지 않는 USL 제품 키의 경우 USL 제품 키를 업데이트하려면 새로 고침을 수행해야 합니다. USL이 아닌 제품 키의 경우 용량 또는 기능 업데이트를 구매하면 Tableau Server에서 활성화해야 하는 추가 제품 키가 Tableau 고객 포털에서 제공됩니다.

USL이 아닌 제품 키를 사용하는 경우 Tableau 고객 포털에서 Tableau Server Creator 제품 키를 선택하여 Tableau Server 관리자를 만들 수 있는지 확인하십시오. 그런 다음 Explorer 및 Viewer(뷰어) 제품 키를 활성화하여 라이선스를 더 추가할 수 있습니다. 제품 키가 활성화되면 관리자는 사용자를 추가하고 사이트 역할을 할당하여 사용 가능한 라이선스를 자동으로 소비할 수 있습니다.

[tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)로 반환된 출력에서 CREATOR, EXPLORER, VIEWER(뷰어) 필드는 각 역할 라이선스 유형에 대한 라이선스 수를 표시합니다. USL 이 아닌 제품 키의 경우 각 역할은 자체 제품 키에 의해 관리됩니다. 따라서 조직에서 세 가지 역할 모두에 대한 라이선스를 구매한 경우 세 개의 제품 키를 활성화해야 합니다. USL 제품 키의 경우 하나의 키에는 TSM에 반영된 모든 역할과 기능이 있습니다.

### 코어 기반 라이선스 모델

코어 라이선스 모델에서 라이선스는 추가할 수 있는 사용자 수 대신 서버가 실행할 수 있는 총 컴퓨터 코어 수를 정의합니다. 이는 서버가 사실상 무제한 사용자, 즉 Explorer 또는 Viewer(뷰어)를 지원할 수 있음을 의미합니다. 이러한 유형의 역할은 이전에 "인터랙터"라는 용어로 사용되었습니다. 코어 기반 라이선스는 역할 기반 라이선스로는 불가능한 [게스트 사용자](https://help.tableau.com/current/server-linux/ko-kr/users_guest.htm) 계정도 허용합니다.

그러나 코어 라이선스 자체에는 서버의 Creator 시트가 포함되지 않습니다(사용자를 추가할 때 사이트 역할이 회색으로 표시됨).

새 데이터 원본은 Tableau Desktop에서 게시하거나 서버에서 Creator 사이트 역할이 있는 사용자가 브라우저를 통해서만 서버에 추가할 수 있습니다. 따라서 (a) 서버에 Creator 사이트 역할이 있는 사용자 또는 (b) 라이선스가 부여된 Tableau Desktop과 Explorer(게시 가능) 사이트 역할이 있는 사용자가 있어야 합니다. (b)의 경우 코어 기반 서버 조직에서 Tableau Desktop에 라이선스를 부여하는 방법에는 두 가지가 있습니다.

- 하나 이상의 역할 기반 Creator 라이선스(Tableau Desktop 및 Tableau Prep Builder 포함) 또는
- 레거시 Tableau Desktop 제품 키를 사용하는 하나 이상의 라이선스가 있는 Tableau Desktop

코어 기반 라이선스가 있는 서버에 Creator 라이선스가 누적되어 있는 경우 해당 역할 기반 Creator 라이선스를 관리자가 사용하게 됩니다. 관리자가 아닌 사용자에게 Creator 사이트 역할을 부여하는 유일한 방법은 먼저 모든 관리자에게 Creator 라이선스가 있으면 됩니다. 그런 다음에만 추가 Creator 라이선스를 사용하여 관리자가 아닌 사용자에게 Creator 사이트 역할을 할당할 수 있습니다.

[tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)로 반환된 출력 목록에서 TYPE 필드에 라이선스가 있는 코어 수가 표시됩니다. 또한 GUEST ACCESS 필드에 `true`가 표시됩니다.

## 내장된 분석 기능 사용량 기반 모델

Tableau가 제공하는 내장된 분석 기능 오퍼링은 조직 외부의 고객에게 Tableau 콘텐츠 및 인사이트를 제공하기 위해 Tableau Server 기능을 외부 솔루션에 포함하려는 고객을 위한 Tableau Server의 사용량 기반 라이선스입니다.

**참고:** 내장된 분석 기능 라이선스는 전체 사용 라이선스와 동일한 환경에서 사용할 수 없습니다. 내장된 분석 기능 라이선스로 변경하려면 먼저 기존의 전체 사용 라이선스를 비활성화한 다음 내장된 분석 기능 라이선스를 활성화하십시오.

예를 들어 소비자 데이터를 분석하고 다양한 소비자 인구 통계에 관한 행동 패턴에 대한 보고서를 생성하는 서비스를 운영하는 조직이 있을 수 있습니다. 이 시나리오에서 Tableau Server는 'Demographics Analyzer(인구 통계 분석기)'라는 특정 독점적 응용 프로그램을 지원하고 내보낸 TXT 파일 및 SQL 데이터베이스와 연결합니다. 조직은 고객이 로그인하여 계정을 관리하고 결과를 볼 수 있는 보안 포털에서 고객에게 비주얼리제이션을 제공합니다. 최종 사용자는 포털에 액세스하는 데 사용하는 계정으로 고유하게 식별되며 이 계정에 따라 사용자 기반 내장된 분석 기능 서버 라이선스 수가 결정됩니다.

내장된 분석 기능 라이선스는 [tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)로 반환된 출력에 표시되지 않습니다. 라이선스를 확인하려면 [Customer Success](https://www.tableau.com/ko-kr/support/customer-success) 팀에 문의하십시오.

## 영구 라이선스 모델(레거시)

이전에 Tableau는 Tableau Server에 대한 액세스 권한을 영구 라이선스로 판매했습니다. 이러한 라이선스는 더 이상 사용할 수 없지만 일부 고객은 이 라이선스 계약을 사용합니다.

영구 라이선스 모델에서 고객은 유지 관리 구독을 지불하고 이는 매년 갱신되었습니다. 유지 관리 기간이 만료되면 소프트웨어는 계속 작동하지만 고객은 기술 지원 및 소프트웨어 업그레이드에 액세스할 수 없습니다. 영구 라이선스에 대한 연간 유지 관리를 더 이상 구매할 수 없습니다.

영구 라이선스는 인터랙터라고 하는 특정 수의 사용자 또는 특정 수의 코어에 대해 판매되었습니다.

- 인터랙터 라이선스는 현재 역할 기반 라이선스와 유사하게 라이선스를 시트로 구매한 명명된 사용자 모델입니다. 그러나 액세스 역할별로 가격이 책정되는 역할 기반 라이선스와 달리, 인터랙터 라이선스에서 라이선스는 역할별로 제한이 없습니다. 라이선스가 있는 사용자는 서버 관리자, 사이트 관리자, 게시자, 인터랙터 또는 Viewer(뷰어)일 수 있습니다. 사용자 역할은 관리자가 콘텐츠 및 서버 구성에 대한 액세스를 관리하기 위한 수단으로만 설정되었습니다.
    
    버전 2020.4 이상에서 유효한 서버 인터랙터 키를 활성화하면 인터랙터 수가 Explorer 역할에 매핑됩니다.
    
    인터랙터 영구 코어 라이선스는 로그인 기반 라이선스 관리를 사용할 수 없습니다. Tableau Desktop 또는 Tableau Prep Builder와 함께 로그인 기반 라이선스 관리를 사용하려면 Creator 구독 라이선스라고도 하는 Creator 한시적 라이선스를 구매해야 합니다.
- 영구 코어 라이선싱의 모델은 구독 코어 라이선싱 모델과 동일하며, 소프트웨어를 실행할 수 있는 컴퓨터 코어 수를 지정하고 무제한 사용자 및 게스트 계정을 지원합니다.

[tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)로 반환된 출력에서 TYPE 필드에 `Perpetual`이 표시됩니다. 참고로, MAINT EXP 날짜도 표시됩니다.

## 라이선스 버전

라이선스 버전에는 사용자에게 부여된 일련의 기능이 포함되어 있습니다. 라이선스 버전은 배포 내에서 혼합될 수 없습니다. 즉, 배포의 모든 사용자는 동일한 라이선스 버전에 있어야 합니다. 라이선스 버전을 선택할 때 전체 배포 요구 사항을 고려하십시오.

### Tableau Cloud 라이선스 버전

- #### Tableau Standard Edition 라이선스
    
    Tableau Standard 버전은 기본 Tableau Cloud 버전입니다. 이를 통해 각 라이선스가 있는 사용자, 거버넌스, 협업, 데이터 준비 및 시각적 분석 기능에 대한 Tableau Cloud 액세스가 가능합니다.
- #### Tableau Enterprise Edition 라이선스
    
    Enterprise 버전은 Tableau Cloud의 정교한 비즈니스 환경을 위해 설계되었습니다. 더 복잡한 데이터 환경에서 더 많은 사용자로 확장하고 엔터프라이즈 표준을 충족하기 위해 고급 관리, 보안 및 데이터 관리 기능이 필요한 조직에 이상적입니다.
    
    Tableau Enterprise에 포함된 기능 목록과 자세한 내용은 [Tableau Enterprise 정보](https://help.tableau.com/current/server-linux/ko-kr/to_tab_enterprise_features.htm)를 참조하십시오.
- #### Tableau Cloud+ Edition 라이선스
    
    Tableau Cloud+ 버전은 Tableau Cloud 전용으로만 제공됩니다. 이는 AI 기반 셀프 서비스 분석을 전면적으로 채택하도록 맞춤화되었습니다. 여기에는 Tableau Agent의 프리미엄 AI 기능, 50개 사이트 제한, 릴리스 미리 보기, Tableau Cloud의 Premier Success 등 대규모 또는 복잡한 배포에 맞춰진 프리미엄 기능이 포함됩니다.
    
    Tableau Cloud+ 버전에 포함된 기능 목록과 자세한 내용은 Tableau Cloud 도움말에서 [Tableau Cloud+ 정보](https://help.tableau.com/current/online/ko-kr/to_tab_plus_features.htm "Tableau+ 기능을 다루는 항목 링크")를 참조하십시오.
- #### Tableau+ Bundle 라이선스
    
    Tableau+ Bundle은 Tableau Cloud에 대해서만 사용할 수 있습니다. 여기에는 Tableau Next를 사용한 에이전트 분석 기능과 Tableau Cloud+ 버전 라이선스가 포함됩니다.
    
    Tableau+ Bundle에 포함된 기능 목록과 자세한 내용은 Tableau Cloud 도움말에서 [Tableau+ Bundle 정보](https://help.tableau.com/current/online/ko-kr/to_tab_plus_features.htm "Tableau+ 기능을 다루는 항목 링크")를 참조하십시오.

### Tableau Server 라이선스 버전

- #### Tableau Standard Edition 라이선스
    
    Tableau Standard 버전은 기본 Tableau Server 버전입니다. 이를 통해 각 라이선스가 있는 사용자, 거버넌스, 협업, 데이터 준비 및 시각적 분석 기능에 대한 Tableau Server 액세스가 가능합니다.
- #### Tableau Enterprise Edition 라이선스
    
    Enterprise 버전은 Tableau Server의 정교한 비즈니스 환경을 위해 설계되었습니다. 더 복잡한 데이터 환경에서 더 많은 사용자로 확장하고 엔터프라이즈 표준을 충족하기 위해 고급 관리, 보안 및 데이터 관리 기능이 필요한 조직에 이상적입니다.
    
    Tableau Enterprise에 포함된 기능 목록과 자세한 내용은 [Tableau Enterprise 정보](https://help.tableau.com/current/server-linux/ko-kr/to_tab_enterprise_features.htm)를 참조하십시오.
- #### Tableau Server+ Edition 라이선스
    
    Server+ 버전은 Tableau Server의 모든 기능을 활용하면서 유연성과 인텔리전스를 통해 더욱 확장하고자 하는 조직을 위해 설계되었습니다. 이 버전은 확장된 배포 환경(프로덕션 환경 1개 및 테스트용의 추가 비프로덕션 환경 최대 6개), 사전 구축된 컨테이너를 통한 신속한 설정, 그리고 조직 전반에 걸쳐 도입을 촉진하고 가치를 극대화하기 위한 프리미엄 성공 지원이 필요한 기업에 이상적입니다.
    
    Tableau Server+ 버전에 포함된 기능 목록과 자세한 내용은 [Tableau Server+ 정보](https://help.tableau.com/current/server-linux/ko-kr/tab_server_plus_features.htm)를 참조하십시오.

## 비공개 연결 라이선스

Tableau Cloud에 Tableau Enterprise 또는 Tableau Cloud+ 버전이나 Tableau+ Bundle이 적용된 경우 비공개 연결을 부가기능 라이선스로 구매할 수 있습니다. 각 비공개 연결에 대한 부가기능 라이선스가 필요합니다.

또한 비공개 연결을 통해 데이터를 보내고 받으려면 데이터 사용량 블록을 구매해야 합니다. 비공개 연결 데이터 사용량은 테라바이트 단위로 청구됩니다.

월별 사용량 요약은 [월별 계정 요약 FAQ](https://help.salesforce.com/s/articleView?id=000390885&type=1)에 설명된 대로 전송됩니다. 보다 빈번하고 세분화된 통계를 원하는 Cloud 관리자는 [작업 로그](https://help.tableau.com/current/server-linux/ko-kr/activity_log_overview.htm)를 사용하여 사용량을 확인할 수 있습니다. Tableau Cloud Manager의 비공개 연결 목록에 표시되는 비공개 연결 끝점 ID는 작업 로그 이벤트의 `endpointID`에 매핑됩니다.

## 기능 라이선스

**중요:** 2024년 9월 16일부터 Advanced Management 및 Data Management는 더 이상 독립 Add-On 옵션으로 사용할 수 없습니다. Advanced Management 및 Data Management 기능은 이전에 이들을 구매한 경우에만 사용할 수 있으며, ableau Enterprise, Tableau Cloud+ 또는 Tableau+ Bundle(Tableau Cloud에 사용 가능) 또는 Tableau Enterprise 또는 Tableau Server+(Tableau Server에 사용 가능)와 같은 특정 라이선스 버전을 구매한 경우에만 사용할 수 있습니다.

기능 라이선스는 다른 라이선스와 다르게 판매됩니다. 독립 라이선스가 있는 기능을 사용하려면 배포의 모든 사용자(또는 모든 코어)에 대해 라이선스가 부여되어야 합니다. 배포에는 라이선스가 허가된 프로덕션 Tableau Server 설치와 프로덕션 설치를 지원하는 라이선스가 허가된 비프로덕션 Tableau Server 설치가 포함됩니다.

이러한 기능은 연 단위 라이선스를 통해 제공되며 라이선스와 관련하여 사용자에게 "전부" 제공되거나 "전혀" 제공되지 않습니다.

- Data Management
- Advanced Management
- 로그인 기반 라이선스 관리

**참고:** 업데이트 가능한 구독 라이선스에는 하나의 라이선스에 기능과 역할이 모두 포함됩니다. 더 이상 여러 기능 및 관련 역할에 대해 여러 라이선스와 제품 키를 활성화할 필요가 없습니다.

### Data Management

Data Management 라이선스에는 역할 기반이거나 코어 기반인 단일 Tableau Server 배포용 Tableau Catalog 및 Tableau Prep Conductor가 포함됩니다. 자세한 내용은 [Data Management 정보](https://help.tableau.com/current/server-linux/ko-kr/dm_overview.htm)를 참조하십시오.

Data Management에는 Prep Conductor의 흐름을 실행하는 데 사용되는 컴퓨팅 성능을 지정하는 리소스 코어가 필요할 수 있습니다. 코어 기반 라이선스가 있는 서버는 4개 이상의 리소스 코어를 구매해야 합니다(Enterprise 버전에 포함됨). [Data Management 라이선스](https://help.tableau.com/current/server-linux/ko-kr/dm_license.htm)를 참조하십시오.

[tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)로 반환된 출력에서 Data Management용 단일 제품 키가 DATA MANAGEMENT 필드에 적합한 라이선스에 따라 `true`로 표시됩니다.

### Advanced Management

Tableau Server Advanced Management는 배포를 기준으로 라이선스가 부여되며, 배포는 역할 기반이거나 코어 기반일 수 있습니다. Advanced Management 및 포함된 기능에 대한 자세한 내용은 [Tableau Server의 Tableau Advanced Management 정보](https://help.tableau.com/current/server-linux/ko-kr/itm_intro.htm)를 참조하십시오.

[tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)로 반환된 출력에서 Advanced Management용 단일 제품 키가 SERVER MANAGEMENT ADD-ON 필드에 적합한 라이선스에 따라 `true`로 표시됩니다.

### 로그인 기반 라이선스 관리

LBLM(로그인 기반 라이선스 관리)은 Tableau Desktop 및 Tableau Prep Builder의 라이선싱을 간소화합니다. 이러한 제품은 제품 키를 사용하는 대신 Creator 라이선스가 있는 사용자가 Tableau Server에서 인증할 때 활성화됩니다. 고객이 Tableau Server 없이 Tableau Desktop 또는 Tableau Prep Builder를 사용하는 경우 LBLM을 사용할 수 없습니다.

**참고**: Tableau Server 버전 2023.1부터 오프라인 배포에서 LBLM이 지원됩니다. LBLM을 사용하는 Tableau Server를 배포하려면 ATR(Authorization-To-Run) 서비스를 사용하도록 Tableau Server를 구성해야 합니다. 자세한 내용은 [오프라인으로 Tableau Server 활성화](https://help.tableau.com/current/server-linux/ko-kr/activate_off.htm)를 참조하십시오.

자세한 내용은 [로그인 기반 라이선스 관리](https://help.tableau.com/current/server-linux/ko-kr/license_lblm.htm)를 참조하십시오.

[tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)로 반환된 출력에서 로그인 기반 라이선스 관리용 단일 제품 키가 LBLM 필드에 적합한 라이선스에 따라 `true`로 표시됩니다.