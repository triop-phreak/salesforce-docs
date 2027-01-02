---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbdde27b3a24b6a991fbc065730f1273b1051039e1a54672b4cb50bf34adf874
title: 코어 기반에서 역할 기반 라이선스로 마이그레이션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/licensing_migrate_from_core.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/licensing_migrate_from_core.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2f776275e5e199a47bbdbd997669ae04a4c907d7099b737ac89e0d503ca9e25
description: Migrate Tableau Server from core-based to role-based licensing.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 코어 기반에서 역할 기반 라이선스로 마이그레이션

Tableau Server를 코어 기반 라이선스 메트릭(Tableau Server를 설치한 프로세서 코어 수 계산)에서 역할 기반 라이선스 메트릭(명명된 사용자 수 계산)으로 마이그레이션할 수 있습니다. 라이선스 메트릭에 대한 자세한 내용은 [라이선스 개요](https://help.tableau.com/current/server-linux/ko-kr/license_server_overview.htm#Licensing%20Overview)를 참조하십시오.

## 역할 기반 라이선스로의 마이그레이션 준비

코어 기반 라이선스에서는 보기만 가능한 게스트 계정을 비롯하여 제한 없는 수의 사용자를 사용할 수 있습니다. 모든 사용자는 Tableau Server에 추가될 때 사이트 역할을 가지며 라이선스가 변경되어도 이러한 사용자 및 사이트 역할은 유지됩니다. 역할 기반 라이선스는 사용자 수를 제한하기 때문에 새 역할 기반 라이선스가 현재 게스트 계정을 사용하는 사용자를 비롯한 Tableau Server에 연결하는 사용자 수를 수용할 수 있는지 확인해야 합니다.

> [!IMPORTANT]
> 
> **중요:** 새 역할 기반 라이선스가 전체 사용자 수를 수용하지 못하는 경우 일부 사용자가 **라이선스 없음** 사이트 역할로 전환되고, 이는 CPU가 상당히 소모되는 작업입니다. 사용자가 많은 경우 모든 사용자가 처리될 때까지 응용 프로그램 서버 프로세스를 사용할 수 없게 될 수 있습니다. 이 작업을 완료하는 데 몇 시간이 걸릴 수 있으므로 적절히 계획하십시오.

마이그레이션하기 전에 마이그레이션이 완료된 후 모든 사용자가 Tableau Server에 액세스할 수 있도록 사용자 라이선스와 해당 제품 키가 있는지 확인합니다.

- [Tableau 고객 포털](http://customer.tableausoftware.com/)에 로그인하여 라이선스를 확인하고 해당 제품 키를 복사합니다.
- 사이트 역할에 대한 자세한 내용은 [사용자의 사이트 역할 설정](https://help.tableau.com/current/server-linux/ko-kr/users_site_roles.htm)을 참조하십시오.
- Tableau Server 설치 환경의 사용자 수를 계산하려면 사용자 목록을 내보내고 Microsoft Excel 같은 도구를 사용하여 사용자 수를 계산합니다. 사용자 목록을 내보내는 방법을 알아보려면 [사용자 목록 내보내기](http://kb.tableau.com/articles/howto/exporting-user-list?lang=ko-kr)를 참조하십시오.
- CPU 부하를 줄이려면 마이그레이션하기 전에 더 이상 존재하지 않거나 환경에 액세스할 필요가 없는 사용자를 제거합니다.
- Active Directory를 사용하고 라이선스가 없는 사용자가 서버에 남아 있는 경우 마이그레이션에 대한 동기화를 해제하면 동기화된 그룹에 라이선스가 자동으로 부여되지 않을 수 있습니다.

## 역할 기반 라이선스로 마이그레이션

역할 기반 라이선스로 마이그레이션하려면 Tableau Server를 중지하고, 코어 기반 제품 키를 비활성화하고, 사용자 기반 제품 키를 활성화한 다음 Tableau Server를 시작해야 합니다. 이 프로세스에서는 Tableau Server가 다시 시작되고 Tableau Server 사용자에게 가동 중단이 발생하기 때문에 사용량이 적은 시간에 라이선스를 마이그레이션해야 합니다.

1. Tableau Server를 중지합니다.
    
    [`tsm stop`](https://help.tableau.com/current/server-linux/ko-kr/cli_stop_tsm.htm) 명령을 사용합니다.
2. 코어 기반 제품 키 비활성화:
    
    [`tsm licenses deactivate`](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMDeactivate) 명령과 코어 기반 제품 키를 사용합니다.
3. 역할 기반 제품 키 활성화:
    
    [`tsm licenses activate`](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMActivate) 명령과 역할 기반 제품 키를 사용합니다.
4. Tableau Server를 시작합니다.
    
    [`tsm start`](https://help.tableau.com/current/server-linux/ko-kr/cli_start_tsm.htm) 명령을 사용합니다.

## 코어 기반 라이선스를 사용하는 서버에서 역할 기반 라이선스 사용

Tableau Server 2018.1 릴리스에서는 기존의 코어 기반 라이선스를 사용하는 Tableau Server 설치 환경에 Creator 역할 기반 라이선스를 추가할 수 있습니다.

**참고**: Tableau Server 설치 환경을 역할 기반 라이선스를 활성화하지 않고 2018.1로 업그레이드하면 Tableau Server UI나 사용 권한이 변경되지 않고 Tableau Server가 계속 이전과 마찬가지로 작동합니다. 유일한 예외는 기존 **Viewer(뷰어)** 사이트 역할의 이름이 **읽기 전용**으로 바뀐다는 것입니다. 버전 2018.2에서는 **읽기 전용** 사이트 역할이 사용 중단되었으며 다시 **Viewer(뷰어)** 사이트 역할이 되었습니다.

Tableau Server에 **Creator** 라이선스가 도입될 때 모든 서버 관리자 사용자에게 **Creator** 라이선스 역할이 있어야 하며, 추가 라이선스가 필요할 수 있습니다. 관리자는 Tableau Server에서 `tsm licenses activate` 명령을 사용하여 라이선스가 허가된 사용자 기능을 증가시켜 추가 **Creator** 라이선스를 활성화할 수 있습니다. 이러한 역할 기반 라이선스를 활성화하면 역할 기반 Creator 라이선스가 부여하는 기능과 코어 기반 라이선스가 부여하는 기능을 조합하여 사용할 수 있습니다. 다양한 유형의 역할 기반 라이선스에 대해 자세히 알아보려면 [역할 기반 라이선스](https://help.tableau.com/current/server-linux/ko-kr/license_server_overview.htm#user-based)를 참조하십시오.

**참고:** 코어 기반 사용자 라이선스에 따라 Tableau Server에 대한 액세스 권한을 갖는 제한 없는 수의 사용자는 역할 기반 라이선스에 따라 **Explorer** 라이선스를 갖는 사용자와 동등한 권한을 갖습니다. **Creator** 기능은 정의된 사용자 라이선스 모델로 제한됩니다.

예를 들어 Tableau Server 설치 환경에 게스트 액세스 권한을 포함한 16개의 코어 라이선스가 있는 경우 USL(업데이트 가능한 구독 라이선스) 제품 키와 10개의 Creator 라이선스를 추가하면 서버에서 다음과 같은 기능을 사용할 수 있습니다.

- Tableau Server를 실행하는 하드웨어에 대한 프로세서 코어 수 제한 16개
- 게스트 액세스
- 무제한 Explorer/Viewer(뷰어) 라이선스(코어 라이선스와 함께 제공되는 무제한 사용자 라이선스 기반)
- 10개의 Creator 라이선스

### 코어 기반 라이선스에서 마이그레이션을 완료하는 예제

위 예제를 확장하기 위해 나중에 코어 기반 라이선스가 비활성화되었다고 가정합니다. 이 경우 다음과 같은 기능을 사용할 수 있습니다.

- 서버 하드웨어에 대한 제한 없음
- 게스트 액세스 권한 없음
- 10개의 Creator 라이선스

50개의 Explorer 라이선스와 200개의 Viewer(뷰어) 라이선스를 추가한 경우 코어 기반 라이선스를 비활성화한 후 다음과 같은 기능을 사용할 수 있습니다.

- 서버 하드웨어에 대한 제한 없음
- 게스트 액세스 권한 없음
- 10개의 Creator 라이선스
- 50개의 Explorer 라이선스
- 200개의 Viewer(뷰어) 라이선스