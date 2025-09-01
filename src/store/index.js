import { configureStore, createSlice } from "@reduxjs/toolkit";

/* =================== Helpers =================== */
const readJSON = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const writeJSON = (key, val) => localStorage.setItem(key, JSON.stringify(val));

/* =================== Popup slice (có sẵn) =================== */
const popupSlice = createSlice({
  name: "popup",
  initialState: { visible: false, product: null },
  reducers: {
    SHOW_POPUP: (state, action) => {
      state.visible = true;
      state.product = action.payload;
    },
    HIDE_POPUP: (state) => {
      state.visible = false;
      state.product = null;
    },
  },
});
export const { SHOW_POPUP, HIDE_POPUP } = popupSlice.actions;

/* =================== Auth slice (đã làm ở bước trước) =================== */
const authSlice = createSlice({
  name: "auth",
  initialState: { user: readJSON("currentUser", null) },
  reducers: {
    ON_LOGIN: (state, action) => {
      state.user = action.payload;
      writeJSON("currentUser", action.payload);
    },
    ON_LOGOUT: (state) => {
      state.user = null;
      localStorage.removeItem("currentUser");
    },
  },
});
export const { ON_LOGIN, ON_LOGOUT } = authSlice.actions;

/* =================== Cart slice (MỚI) =================== */
/*
  Item trong cart: {
    id: string|number,
    product: {...},   // giữ các field sản phẩm (img1, name, price, ...)
    qty: number
  }
*/
const initialCart = { listCart: readJSON("cart", []) };

const cartSlice = createSlice({
  name: "cart",
  initialState: initialCart,
  reducers: {
    ADD_CART: (state, action) => {
      const { product, qty = 1 } = action.payload || {};
      if (!product) return;
      const id = product?._id ?? product?.id;
      if (id == null) return;

      const found = state.listCart.find((it) => String(it.id) === String(id));
      if (found) {
        found.qty += Number(qty) || 1;
      } else {
        state.listCart.push({
          id,
          product,
          qty: Number(qty) || 1,
        });
      }
      writeJSON("cart", state.listCart);
    },

    UPDATE_CART: (state, action) => {
      const { id, qty } = action.payload || {};
      const item = state.listCart.find((it) => String(it.id) === String(id));
      if (!item) return;
      const next = Math.max(1, Number(qty) || 1);
      item.qty = next;
      writeJSON("cart", state.listCart);
    },

    DELETE_CART: (state, action) => {
      const id = action.payload;
      state.listCart = state.listCart.filter(
        (it) => String(it.id) !== String(id)
      );
      writeJSON("cart", state.listCart);
    },

    // tiện lợi: làm trống giỏ (không bắt buộc)
    CLEAR_CART: (state) => {
      state.listCart = [];
      writeJSON("cart", state.listCart);
    },
  },
});
export const { ADD_CART, UPDATE_CART, DELETE_CART, CLEAR_CART } =
  cartSlice.actions;

/* ======= Selectors tiện dụng ======= */
export const selectCartCount = (state) =>
  state.cart.listCart.reduce((s, it) => s + it.qty, 0);

export const selectCartTotal = (state) =>
  state.cart.listCart.reduce(
    (s, it) => s + (Number(it.product?.price) || 0) * it.qty,
    0
  );

/* =================== Store =================== */
export const store = configureStore({
  reducer: {
    popup: popupSlice.reducer,
    auth: authSlice.reducer,
    cart: cartSlice.reducer,
  },
});
