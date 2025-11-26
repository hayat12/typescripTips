async function getUser(id: string) {
    return Promise.resolve({ id: 1, name: "Hayat" });
}
type IUser = Awaited<ReturnType<typeof getUser>>