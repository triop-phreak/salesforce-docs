---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a439a9d6862cf1de2bcf64da07be2543eea2ed861e4408eb476bcf4f455d3c6
title: 구독 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80443ebc80320afe6e8c9c8e909c9598ea0b65c1b68a95b41533b616f2547675
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 구독 문제 해결

## "이 이메일의 뷰 스냅샷을 적절하게 렌더링할 수 없습니다."

이 오류 메시지와 함께 구독을 수신할 경우 여러 가지 이유가 있습니다.

- **자격 증명 누락**: 일부 뷰가 내장된 자격 증명으로 게시되었습니다.내장된 자격 증명이 최신이 아니거나 내장된 자격 증명 없이 뷰가 다시 게시될 경우 위의 오류를 수신할 수 있습니다.
- **데이터베이스가 일시적으로 중지**: 뷰에 라이브 데이터베이스 연결이 있고, 구독이 생성되자 데이터베이스가 일시적으로 중지되는 경우 위의 오류를 수신할 수 있습니다.
- **백그라운드 프로세스 시간 초과**: 기본적으로 구독을 처리하는 백그라운드 프로세스에는 뷰 렌더링에 대해 뷰당 30분의 시간 초과 값이 있습니다.뷰 렌더링이 이 시간 제한을 초과하는 경우 통합 문서의 다음 뷰가 시간 초과로 인해 실패한 작업이 됩니다.대부분의 경우 기본값이 충분한 시간이지만지만 백그라운드 프로세스가 매우 크고 복잡한 대시보드를 처리하는 경우 시간이 부족할 수 있습니다.[비추출용 백그라운드 작업](https://help.tableau.com/current/server-linux/ko-kr/adminview_backgrnd_nonextract.htm) 관리 뷰에서 이 경우에 해당하는지 확인할 수 있습니다.시간 초과 임계값을 늘리려면 `tsm configuration set` `[subscriptions.timeout](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#subscriptions_timeout)` 명령을 사용합니다.

## 이메일의 이미지가 표시되지 않음

구독 이메일에서 콘텐츠의 이미지가 표시되려면 뷰를 구독하는 사용자에게 보기 사용 권한과 더불어 이미지/PDF 다운로드 사용 권한이 있어야 합니다.자세한 내용은 [사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm#permissioncapabilities)을 참조하십시오.

## 확장 프로그램 또는 Pulse 개체를 볼 수 없음

Tableau Cloud 2026.1 이상에서는 확장 프로그램 또는 Pulse 대시보드 개체가 포함된 뷰를 다운로드하거나 구독할 수 있습니다.이 기능은 Tableau 2026.3에서 새로 게시된 통합 문서의 축소판, 데이터 알림 이메일 및 REST API 기반 이미지 내보내기를 포함하도록 확장되었습니다.

Tableau Server 2026.3.1부터 확장 영역이 포함된 뷰의 정적 출력 생성을 지원하기 위해 Tableau Server 배포에서 이 확장된 내보내기 기능을 사용할 수 있습니다.이번 업데이트를 통해 확장 프로그램, 웹 영역, 데이터 앱 및 이미지 개체를 정확하게 반영하는 정적 출력을 생성할 수 있습니다.Tableau Cloud와 마찬가지로 사용자 다운로드, 구독, 축소판, 데이터 기반 알림 및 REST API 출력을 지원합니다.

특정 조건에서 호환성 요구 사항을 충족하지 못하면 새로 생성된 출력에 이러한 웹 기반 개체가 여전히 빈 상태로 렌더링될 수 있습니다.

웹 개체가 비어 있는 경우 다음 호환성 요구 사항을 확인하십시오.

**확장 프로그램 유형:**

- **Tableau Cloud:** Tableau의 신뢰할 수 있는 확장 프로그램(Tableau Exchange에서 사용 가능) 및 Pulse 대시보드 개체만 지원됩니다.대시보드에서 네트워크 지원 확장 프로그램을 사용하는 경우 구독 이미지에서 개체가 빈 상태로 표시됩니다.
- **Tableau Server:** Pulse 대시보드 개체는 지원되지 않으며 빈 상태로 표시됩니다.Tableau Server가 액세스할 수 있는 경우 네트워크 지원 확장 프로그램, 자체 호스팅 또는 파트너 호스팅 확장 프로그램, 웹 페이지 개체 및 웹 이미지 개체가 지원됩니다.네트워크 정책이나 방화벽 설정으로 인해 콘텐츠에 대한 액세스가 차단되는 경우 개체가 빈 상태로 표시됩니다.액세스 권한을 확인하려면 서버 관리자에게 문의하십시오.

**서비스 가용성(Tableau Server):** 구독하는 확장 프로그램 및 웹 콘텐츠는 웹 콘텐츠 스냅샷 서비스를 통해 렌더링됩니다.관리자가 서비스를 사용하지 않도록 설정한 경우 구독이 레거시 이미지 내보내기로 대체되므로 이러한 개체는 빈 상태로 표시됩니다.서비스가 사용하도록 설정되어 있는지 확인하려면 서버 관리자에게 문의하십시오.

**실행 시간이 긴 뷰 또는 확장 프로그램:** 복잡한 Tableau 뷰 또는 웹 렌더링 콘텐츠를 로드하는 데 시간이 오래 걸리면 렌더링이 완료되기 전에 웹 콘텐츠 스냅샷 서비스가 이미지를 캡처할 수 있습니다.이로 인해 스냅샷 이미지에 로딩 스피너 또는 불완전한 영역이 표시될 수 있습니다.이 문제를 방지하려면 표준 성능 문제 해결 방법을 통해 뷰를 최적화하고 로드 시간을 줄이십시오.

**뷰 상태:** 구독은 뷰의 게시된 버전 또는 저장된 사용자 지정 뷰를 기반으로 렌더링됩니다.저장하지 않은 변경이나 선택은 구독 이메일에 표시되지 않습니다.

**내보내기 파일 형식:** 확장 프로그램 및 Pulse 개체는 구독이 이미지 형식으로 제공되는 경우에만 렌더링되며, 현재 PDF 첨부 파일에서는 지원되지 않습니다.또한 현재 확장 영역이 포함된 REST API 내보내기에서는 PNG만 지원되므로 개발자는 이러한 내보내기에 SVG 형식을 지정하지 않는 것이 좋습니다.

**통합 문서 저장:** 웹 작성에서 비주얼리제이션 확장 프로그램을 추가한 후 통합 문서를 저장하여 구독 엔진이 새 콘텐츠에 액세스할 수 있도록 하십시오.마찬가지로, 이전에 게시된 통합 문서에 빈 축소판이 표시되는 경우 수동으로 다시 게시하면 Tableau Cloud 및 Tableau Server에서 축소판이 새로 고쳐집니다.

## 구독할 수 없음

Tableau Server의 뷰를 볼 수 있고 오른쪽 위에 구독 아이콘(![구독 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/subscribe_icon.png))이 나타나는 경우 뷰를 구독할 수 있습니다.

뷰를 구독하려면 Tableau Server를 올바르게 구성해야 하며([구독 관리](https://help.tableau.com/current/server/ko-kr/subscribe.htm)에 설명됨) 구독하려는 뷰에 해당 데이터 원본에 대한 내장된 자격 증명이 있거나 자격 증명이 필요 없는 뷰여야 합니다.후자의 예로는 새로 고쳐지지 않는 추출 항목에 연결되는 통합 문서 또는 통합 문서 게시 시점에 포함된 파일에 있는 통합 문서 데이터입니다.자격 증명 내장은 Tableau Desktop에서 수행되는 단계입니다(자세한 내용은 [Tableau 도움말](https://help.tableau.com/current/pro/desktop/ko-kr/publishing_sharing_authentication.htm) 참조).

## 구독 아이콘 없음

뷰를 볼 수 있지만 구독할 수는 없습니다.이 오류는 다음과 같은 이유로여러 가지 이유로 발생할 수 있습니다.

- **구독이 예약되지 않음**: 구독이 예약되지 않았거나 모든 구독 예약이 사용되지 않도록 설정된 경우 구독 아이콘이 나타나지 않습니다.구독 일정을 설정하려면 [일정 만들기 또는 수정](https://help.tableau.com/current/server/ko-kr/schedule_manage_create.htm)을 참조하십시오.
- **뷰에 라이브 데이터베이스 연결이 사용됨**: 뷰를 처음 클릭할 때 데이터베이스 자격 증명을 입력해야 하는 라이브 데이터베이스 연결을 사용하는 뷰의 경우 구독할 수 없습니다.구독에는 뷰 또는 통합 문서와 데이터 및 일정이 포함됩니다.뷰에 필요한 데이터를 전달하려면 Tableau Server에 내장된 데이터베이스 자격 증명이 있거나 자격 증명이 필요 없는 데이터가 있어야 합니다.라이브 데이터베이스 연결을 사용하는 경우 Tableau Server에는 자격 증명이 없으며 개별 사용자만 자격 증명을 보유합니다. 이 때문에 자격 증명이 필요하지 않거나 자격 증명이 내장되어 있는 뷰만 구독할 수 있습니다.

- **Tableau Server가 신뢰할 수 있는 인증을 사용하도록 구성됨**: 또한 Tableau Server에 신뢰할 수 있는 인증이 구성된 경우 뷰를 볼 수는 있지만 구독할 수는 없습니다(구독 아이콘이 표시되지 않음).자세한 내용은 [구독에 대한 액세스 보장](https://help.tableau.com/current/server/ko-kr/subscribe_alert_access.htm)을 참조하십시오.

- **라이브 데이터베이스 연결에서 OAuth 인증 사용**: OAuth 자격 증명이 라이브 데이터 원본에 내장되어 있지 않거나 사용자 키 체인과 함께 저장되지 않은 경우 또는 OAuth 새로 고침 토큰이 만료된 경우 사용자는 뷰를 구독하지 못할 수 있습니다.

## 잘못되었거나 "취소한" 구독 수신

제품 인스턴스 외에도 Tableau Server의 테스트 또는 개발 인스턴스에서 구독을 구성할 경우 제품 외 인스턴스에서는 구독을 사용하지 마십시오.모든 인스턴스에서 구독을 계속 사용하도록 설정하면 사용자가 유효한 것 같지만 작동하지 않는 구독을 수신하거나 뷰나 통합 문서에서 구독을 취소한 경우에도 구독을 수신할 수 있습니다.

## 첨부 파일 누락

관리자가 사용하도록 설정한 경우 구독에 PDF 첨부 파일을 추가할 수 있습니다.PDF 첨부 파일이 구독에서 누락된 경우 PDF 크기가 이메일 서버 크기 제한 또는 서버 관리자가 설정한 최대 크기 제한을 초과하기 때문일 수 있습니다.Tableau Server에서 구독에 추가할 수 있는 PDF 첨부 파일의 최대 크기 제한은 tsm configuration 옵션 `subscriptions.max_attachment_size_megabytes`를 사용하여 조정할 수 있습니다.자세한 내용은 [서버 이벤트 알림 구성](https://help.tableau.com/current/server-linux/ko-kr/email.htm) 및 [구독을 위한 사이트 설정](https://help.tableau.com/current/server-linux/ko-kr/subscribe.htm)을 참조하십시오.

Tableau 2024.1부터 자체 전송 서버를 사용하여 이메일을 보낼 수 있으며, 이를 통해 최대 이메일 크기가 10MB인 첨부 파일을 보낼 수 있습니다.

이 기능을 사용하도록 설정하려면 사이트 설정으로 이동하여 이메일 알림 사용자 지정 섹션을 찾은 다음 SMTP 서버 사용 옆의 확인란을 선택합니다.

참고: 자체 전송 서버를 사용하는 경우 Tableau는 10MB 제한 미만의 첨부 파일 하위 집합이 포함된 구독 이메일을 보내려고 시도하지만, 보낼 수 있는지는 보장되지 않습니다.Tableau가 첨부 파일을 보낼 수 없는 경우 첨부 파일이 너무 커서 보낼 수 없다는 메시지가 표시됩니다.

## 일시 중단된 구독

기본적으로 구독은 구독이 연속 5회 실패한 후 일시 중단됩니다.구독이 일시 중단되기 전의 구독 실패에 대한 임계값 수를 변경하려면 tsm configuration set 옵션인 `backgrounder.subscription_failure_threshold_for_run_prevention`을 사용합니다.이 옵션은 구독을 일시 중단하는 데 필요한 연속 구독 실패 횟수에 대한 임계값을 설정합니다.이 설정은 서버 전체 설정입니다.

구독이 일시 중단되기 전의 구독 실패 임계값 수는 서버 관리자만 구성할 수 있습니다.이 임계값 설정에 대한 자세한 내용은 [구독을 위한 서버 설정](https://help.tableau.com/current/server/ko-kr/subscribe.htm#suspended-subscriptions)을 참조하십시오.

구독이 일시 중단된 경우 기본적으로 관리자에게 이메일이 전송되지 않지만 각 사이트에서 **내 계정 설정**을 사용하여 일시 중단 이메일을 신청할 수 있습니다.

### 일시 중단된 구독 다시 시작

관리자 및 구독 소유자는 여러 방법으로 구독을 다시 시작할 수 있습니다.

- 콘텐츠 설정의 내 구독 탭에서
- 각 통합 문서의 구독 탭에서
- 작업 아래의 구독 탭에서(서버 관리자 전용)

구독이 다시 시작되면 알림 실패 수가 0으로 돌아갑니다.구독은 예정된 다음 평가 시간에 다시 평가됩니다.

### 구독 빈도를 "데이터 새로 고침 시"로 설정할 수 없음

통합 문서에서 게시된 추출에 대한 연결을 사용하는 경우 추출을 새로 고칠 때 실행할 구독을 설정할 수 있습니다.통합 문서에서 다음을 사용하는 경우 구독을 만들거나 수정할 때 빈도 옵션이 표시되지 않을 수 있습니다.

- 둘 이상의 추출 새로 고침
- 라이브 데이터 연결

## 구독이 도착하지 않음("이메일을 보내는 동안 오류가 발생했습니다.명령을 SMTP 호스트로 보낼 수 없습니다.")

구독이 도착하지 않고 있으며 SMTP 서버가 암호화된(TLS) 세션을 사용할 경우 Windows 이벤트 뷰어에 위 오류가 나타날 수 있습니다.TLS로 구성된 SMTP 서버에 구독을 보내려면 Tableau Server에서 보안 SMTP를 구성해야 합니다.자세한 내용은 [SMTP 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/config_smtp.htm#conf)을 참조하십시오.(이 오류가 발생하는 경우 Tableau Server에는 여전히 구독이 [비추출용 백그라운드 작업](https://help.tableau.com/current/server/ko-kr/adminview_backgrnd_nonextract.htm) 관리 뷰로 전송되고 있다고 나타납니다.)

## 데이터 품질 경고 또는 민감도 레이블 누락

데이터 품질 경고 및 민감도 레이블은 다음의 경우 구독 이메일에 포함됩니다.

- Tableau Server 또는 Tableau Cloud 라이선스에 Data Management가 포함됩니다.자세한 내용은 [Data Management 정보](https://help.tableau.com/current/server-linux/ko-kr/dm_overview.htm)를 참조하십시오.
- Tableau Catalog가 사용되도록 설정되었습니다.자세한 내용은 [Tableau Catalog 사용](https://help.tableau.com/current/server-linux/ko-kr/dm_catalog_enable.htm)을 참조하십시오.
- 사이트 설정에서 뷰 및 통합 문서 구독의 높은 표시 유형 데이터 레이블 아래의 확인란이 선택되어 있습니다.(이전 버전에서는 확인란이 데이터 품질 경고 구독 아래에 있습니다.)