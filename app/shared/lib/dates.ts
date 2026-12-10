// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function shanghaiDisplayTime(date = new Date()) {
    return new Intl.DateTimeFormat("zh-CN", {
        timeZone: "Asia/Shanghai",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(date);
}
export function formatDate() {
    return new Intl.DateTimeFormat("zh-CN", {
        month: "long",
        day: "numeric",
        weekday: "long",
    }).format(new Date());
}
