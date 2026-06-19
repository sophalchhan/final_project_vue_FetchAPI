import { defineStore } from "pinia";
import api from "@/services/api";

export const useProductStore = defineStore("products", {
  state: () => ({
    electronics: [],
    jewelery: [],
    mensClothing: [],
    womensClothing: [],
    products: [],
    product: null,
    loading: false,
  }),

  actions: {
    //fetch in Home View
    async fetchHomeProducts() {
      try {
        this.loading = true;

        const [electronics, jewelery, mens, womens] =
          await Promise.all([
            api.get("/products/category/electronics"),
            api.get("/products/category/jewelery"),
            api.get("/products/category/men's clothing"),
            api.get("/products/category/women's clothing"),
          ]);

        this.electronics = electronics.data;
        this.jewelery = jewelery.data;
        this.mensClothing = mens.data;
        this.womensClothing = womens.data;
      } catch (error) {
        console.error(error);
      } finally {
        this.loading = false;
      }
    },

    //fetch in Products View
    async fetchProducts() {
      try {
        this.loading = true;

        const response = await api.get("/products");

        // console.log(response.data);

        this.products = response.data;
      } catch (error) {
        console.error(error);
      } finally {
        this.loading = false;
      }
    },

    async fetchProduct(id) {
      try {
        this.loading = true;

        const response = await api.get(`/products/${id}`);

        this.product = response.data
      } catch (error) {
        console.log(error);
      } finally {
        this.loading = false
      }
    },
  },
});