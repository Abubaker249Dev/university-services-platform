import {
  FileText,
  GraduationCap,
  ClipboardCheck,
  RefreshCw,
  MessageSquare,
  FolderOpen,
} from "lucide-react";

export const services = [
  {
    title: "طلب شهادة قيد",
    description: "استخراج شهادة تثبت قيدك بالجامعة.",
    icon: GraduationCap,
    color: "blue",
  },
  {
    title: "طلب إفادة أكاديمية",
    description: "الحصول على إفادة بالوضع الأكاديمي.",
    icon: FileText,
    color: "green",
  },
  {
    title: "مراجعة الدرجات",
    description: "تقديم طلب لمراجعة نتيجة مادة.",
    icon: ClipboardCheck,
    color: "orange",
  },
  {
    title: "طلب إعادة تصحيح",
    description: "تقديم طلب إعادة تصحيح امتحان.",
    icon: RefreshCw,
    color: "purple",
  },
  {
    title: "الشكاوى والتظلمات",
    description: "إرسال شكوى أو تظلم للإدارة المختصة.",
    icon: MessageSquare,
    color: "red",
  },
  {
    title: "طلب مستندات جامعية",
    description: "طلب مستندات ووثائق جامعية أخرى.",
    icon: FolderOpen,
    color: "teal",
  },
];

export const requests = [
  {
    id: "REQ-2026-001",
    service: "شهادة قيد",
    date: "2026/12/25",
    status: "مكتمل",
    statusType: "completed",
  },
  {
    id: "REQ-2026-002",
    service: "إفادة أكاديمية",
    date: "2026/12/27",
    status: "قيد المعالجة",
    statusType: "processing",
  },
  {
    id: "REQ-2026-003",
    service: "مراجعة الدرجات",
    date: "2026/12/29",
    status: "يحتاج إلى إجراء",
    statusType: "action",
  },
];