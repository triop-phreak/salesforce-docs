---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46f6beef5a23ddf85e4753cffb369e023e084e24ea4b2401c70380198e80991c
title: 블루/그린 접근 방식을 사용하여 Tableau Server 업그레이드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server-upgrade-blue-green.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-blue-green.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e242c9688e2c6d79ac7217439306703ad280d3e43e71fc847b71c96cabebf00
description: Use a Blue/Green approach to upgrade Tableau Server with reduced risk.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 블루/그린 접근 방식을 사용하여 Tableau Server 업그레이드

Tableau Server의 현재 위치 업그레이드를 수행하여 충분한 서비스를 활용할 수 있는 조직이 많지만, Tableau를 미션 크리티컬 용도로 사용하는 다른 조직에서는 추가 작업 및 리소스를 투자하여 위험과 영향을 줄이는 보다 강력한 엔터프라이즈급 업그레이드 접근 방식을 원할 수 있습니다. 이러한 경우에는 “블루/그린” 업그레이드 접근 방식으로 다음과 같은 특징의 결과를 달성하는 것이 좋습니다.

- 응용 프로그램을 새로 구성된 호스트 비프로덕션 환경에 안정적으로 배포(현재 위치 업그레이드와 비교)
- 비프로덕션 환경에서 새 버전의 사전 프로덕션 테스트를 수행하여 비즈니스 크리티컬 기능을 검증(예: 공통 사용 사례를 테스트하여 조직에 영향을 미칠 수 있는 동작 변경 감지)
- 프로덕션과 동일한 환경에서 테스트를 수행하여 통합 및 리소스 요구 사항 검증
- 이전 버전으로 빠르게 롤백 가능

이 개괄적인 지침은 업그레이드에 대한 블루/그린 접근 방식을 설명합니다. 이 접근 방식은 많은 대규모 고객 환경에 사용된 Tableau Server(및 기타 미션 크리티컬 응용 프로그램)를 성공적으로 업그레이드하는 데 사용되었습니다. 블루/그린 업그레이드는 [오래된 업계 관행](https://martinfowler.com/bliki/BlueGreenDeployment.html "Martin Fowler의 \"BlueGreenDeployment\"")입니다. 여기에는 많은 변형이 있으며 아래의 특정 단계는 가능한 경로 중 하나입니다. 이 접근 방식을 조직의 다음 업그레이드에 맞게 사용자 지정하는 것과 관련된 구체적인 지침을 찾는 경우라면 프리미엄 지원 기술 계정 관리자에게 문의하거나 회계 책임자 또는 제공 파트너와 서비스 연계에 대해 논의하시기 바랍니다.

블루/그린 접근 방식에는 기존 프로덕션 환경의 구성("블루" 설치)을 미러링하는 비프로덕션 환경("그린" 설치)에 새 버전의 Tableau Server를 설치하는 작업이 포함됩니다. Tableau 라이선스의 목적에 따라 Tableau는 라이선스 계약에 자세히 설명된 것처럼 배포 시 단일 프로덕션 환경을 지원하기 위해 두 개(2)의 비프로덕션 환경에 대한 표준 권한을 부여합니다. 이러한 비프로덕션 환경은 이 Tableau 기술 자료 문서 [Tableau Server 테스트 환경의 라이선스](https://kb.tableau.com/articles/howto/test-environment-license?lang=ko-kr)에 설명된 대로 테스트 환경의 의도된 사용에 따라 이 방법에 사용될 수 있어야 합니다.

프로덕션 환경의 콘텐츠를 비프로덕션 환경(예: 테스트 환경)의 그린 설치에 복사하여 Tableau Server의 업그레이드된 인스턴스를 만들 수 있습니다. 이렇게 하면 가동 중단 시간을 최소화하고 필요한 경우 원래 프로덕션 설치로 대체할 수 있는 안전망을 만들 수 있습니다. 그린 환경에서 모든 중요한 콘텐츠가 작동한다고 판단되면 사용자를 새 환경(그린)으로 전환합니다. 그린 환경은 프로덕션 환경이 되며, 원래 설치 환경(블루 환경)은 비프로덕션 환경으로 유지 관리되어 이후 업그레이드를 지원할 수 있습니다.

다음으로 알아볼 것은 Tableau Server 업그레이드에 대한 접근 방식으로 블루/그린을 사용할 때 필요한 개괄적 단계입니다. 이러한 단계에서는 사용자 트래픽을 한 설치에서 다른 설치로 리디렉션할 수 있는 부하 분산 장치 또는 DNS가 있고 업그레이드할 새 버전의 Tableau를 다운로드한 것으로 가정합니다.

**중요:** 블루/그린 설치는 프로덕션 환경으로 취급되어야 합니다. 재해 복구 또는 일반 테스트 환경으로 사용되어서는 안 됩니다. 재해 복구에 대한 자세한 내용은 Tableau Blueprint에서 [재해 복구](https://help.tableau.com/current/blueprint/ko-kr/bp_hardware_platform.htm#disaster-recovery)를 참조하십시오.

1. Tableau Server의 프로덕션 설치를 최대한 가깝게 미러링하는 두 번째 서버 설치를 만듭니다. 이 두 번째 환경이 그린 설치(비프로덕션 환경)입니다. 이 환경에는 프로덕션 환경(“블루”)와 유사한 용량, 리소스 및 구성이 있어야 합니다. 업그레이드 후에는 그린 인스턴스가 프로덕션 인스턴스가 되기 때문입니다.
2. Tableau Server 블루 설치의 초기 백업 및 설정 내보내기를 만듭니다. 이들은 그린 환경의 초기 UAT(사용자 수용 테스트)에 사용됩니다. 실제로 블루에서 그린으로 전환할 때 사용할 최신 상태의 최종 백업 및 내보내기를 나중에 만들 것입니다.
    
    1. 백업: 백업 만들기에 대한 자세한 내용은 [Tableau Server 데이터 백업](https://help.tableau.com/current/server-linux/ko-kr/db_backup.htm)을 참조하십시오.
    2. 설정 내보내기: 블루 설치에서는 백업과 함께 설정도 내보내야 합니다. 일부 설정은 그린 환경에서 수동으로 다시 만들어야 합니다. 자세한 내용은 [수동 프로세스가 필요한 백업 자산](https://help.tableau.com/current/server-linux/ko-kr/backup_restore.htm#Backup2)을 참조하십시오.
3. 그린에서 Tableau Server의 새 버전을 설치합니다. 블루에서 사용하는 것과 동일한 ID 저장소와 ‘서비스 계정’ 서비스 계정을 지정해야 합니다.
4. 초기 블루 백업 및 설정 내보내기를 사용하여 그린 설치를 업데이트합니다.
    
    1. 그린 설치에서 블루 환경의 백업을 복원합니다.
    2. 블루 설치에서 내보낸 설정을 가져옵니다. 내보낸 .json 파일을 항상 직접 가져올 수 있는 것은 아닙니다. 섹션을 편집하거나 제거해야 할 수도 있습니다. 주 버전 업그레이드 사이에 더 많은 수동 변경을 수행해야 할 수 있습니다. 예를 들어 토폴로지 정보가 불완전하여 Tableau Server 구성이 작동하지 않을 수 있습니다. [핵심 Tableau Server 기능 복원](https://help.tableau.com/current/server-linux/ko-kr/backup_restore.htm#Restorin)을 참조하십시오.
5. 그린에서 예약된 작업을 사용하지 않도록 설정하여 테스트 중에 중복 메시지가 전송되는 것과 데이터베이스 리소스의 과부하를 방지합니다. 자세한 내용은 [서버 업그레이드 - 예약된 작업 사용 안 함](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-baseline-disable-tasks.htm)을 참조하십시오.
6. 그린 설치를 테스트하여 예상대로 기능하는지 확인합니다. UAT(사용자 수용 테스트)를 수행하고 원하는 경우 부하 테스트를 시뮬레이션합니다. Tableau와 통합된 스크립트 또는 API가 있는 경우 이러한 통합도 테스트해야 합니다. 테스트가 완전할수록 원래 블루 설치와 새로운 그린 설치 간의 불일치에 철저히 대비하고 해결할 수 있습니다.
7. 블루 설치에서 그린의 프로덕션에 사용할 백업 및 내보내기 설정을 만들 준비를 합니다. 예를 들어 Tableau에 대한 액세스를 제한하거나 사용자에게 콘텐츠를 변경하지 말라는 메시지를 보내고 백업이 만들어진 후 수행되는 변경은 손실될 수 있음을 경고합니다.
8. 블루의 최종 백업을 만듭니다. 이 백업은 그린을 최신 상태의 프로덕션 콘텐츠로 만들 때 사용할 백업입니다. 정기 백업을 수행하는 경우 최신 프로덕션 백업을 사용해도 됩니다. 단, 백업이 만들어진 후에 블루에서 수행된 모든 변경 또는 업데이트는 손실된다는 점을 유의하십시오. 이 백업이 만들어진 후에는 프로덕션 환경에서 “변경 동결”을 통해 새 통합 문서 또는 데이터 원본이 추가되지 않고 기존 콘텐츠가 변경되지 않도록 하는 것이 좋습니다.
9. 수동으로 처리해야 할 수 있는 자산에 주의하면서 블루 환경의 설정을 내보냅니다. 자세한 내용은 [핵심 Tableau Server 기능 복원](https://help.tableau.com/current/server-linux/ko-kr/backup_restore.htm#Restorin)을 참조하십시오.
10. 최종 블루 백업을 복원하고 블루 설정 파일을 그린으로 가져옵니다. 필요한 경우 수동으로 구성을 변경하십시오.
11. 그린 콘텐츠의 UAT/온전성 확인을 수행합니다.
12. 위의 5단계에서 사용하지 않도록 설정한 모든 작업, 구독 및 알림에 대한 일정을 다시 사용하도록 설정합니다.
13. 부하 분산 장치 또는 DNS를 사용하여 사용자를 그린으로 전환하고 블루에 대한 액세스를 차단합니다.
14. 그린 서버가 원하는 대로 기능하는지 확인하고 프로덕션 부하 문제를 모니터링합니다. Advanced Management가 있는 경우 Resource Monitoring Tool 를 사용하여 성능을 모니터링할 수 있습니다.
15. (선택 사항) 향후 업그레이드를 위해 블루 환경을 유지하고 있지 않으면 다음과 같이 블루 환경 제품 키를 비활성화합니다.
    
    - ATR로 활성화된 Tableau Server 2021.4 이상의 경우 [제품 키 비활성화](https://help.tableau.com/current/server-linux/ko-kr/license_deactivate.htm)를 참조하십시오.
    - ATR로 활성화되지 않은 Tableau Server의 모든 버전에 대해서는 [제품 키 비활성화](https://help.tableau.com/current/server-linux/ko-kr/license_deactivate.htm)를 참조하십시오.
    - Tableau Server 2021.3 및 ATR로 활성화된 이전 버전의 경우 [다른 Tableau Server로 Server ATR 라이선스 이동](https://help.tableau.com/v2021.3/server/ko-kr/atr_service.htm#move-a-server-atr-license-to-another-tableau-server)을 참조하십시오.
16. (선택 사항) 향후 업그레이드를 위해 블루 환경을 유지하고 있지 않으면 블루 환경을 중지하고 환경 해제를 준비하십시오. 해제에 대한 자세한 내용은 [컴퓨터에서 Tableau Server 제거](https://help.tableau.com/current/server-linux/ko-kr/remove_tableau.htm)를 참조하십시오.