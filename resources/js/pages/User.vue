<template>
    <div>
        <h1>User Page</h1>
    </div>

    <div v-if="response">
        API RESPONSE<br />
        {{ response }}
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { apiCall } from "../services/api";

const response = ref(null);

onMounted(async () => {
    const res = await apiCall("GET", "/user");

    if (res.success) {
        response.value = JSON.stringify(res.data, null, 2);
    } else {
        response.value = res.error;
    }
});
</script>
