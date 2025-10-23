<template>
  <div>
    <h1 class="text-center">Student List</h1>
    <button @click="goToAddPage" class="btn btn-primary">Add Student</button>
    <StudentList />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import StudentList from '../components/StudentList.vue'

const router = useRouter()

const goToAddPage = () => {
  router.push('/add')
}
</script>


