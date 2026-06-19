import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
    state: () => ({
        user: null,
        token: null,
    }),

    getters: {
        isAuthenticated: (state) => !!state.token,
    },

    actions: {
        login(email, password) {
            // Demo login
            if (
                email === "admin@gmail.com" &&
                password === "123456"
            ) {
                this.user = {
                    name: "Admin",
                    email,
                };

                this.token = "fake-jwt-token";

                return true;
            }

            return false;
        },

        logout() {
            this.user = null;
            this.token = null;
        },
    },

    persist: true,
});